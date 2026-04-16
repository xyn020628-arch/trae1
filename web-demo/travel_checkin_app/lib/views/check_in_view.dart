import 'dart:io';
import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import 'package:geolocator/geolocator.dart';
import 'package:provider/provider.dart';
import 'package:crypto/crypto.dart';
import 'dart:convert';
import 'package:travel_checkin_app/models/check_in.dart';
import 'package:travel_checkin_app/services/auth_service.dart';
import 'package:travel_checkin_app/services/storage_service.dart';
import 'package:travel_checkin_app/services/blockchain_service.dart';

class CheckInView extends StatefulWidget {
  const CheckInView({super.key});

  @override
  State<CheckInView> createState() => _CheckInViewState();
}

class _CheckInViewState extends State<CheckInView> {
  File? _image;
  Position? _position;
  String _locationName = "Detecting location...";
  bool _isLoading = false;

  @override
  void initState() {
    super.initState();
    _getLocation();
  }

  Future<void> _getLocation() async {
    bool serviceEnabled = await Geolocator.isLocationServiceEnabled();
    if (!serviceEnabled) return;

    LocationPermission permission = await Geolocator.checkPermission();
    if (permission == LocationPermission.denied) {
      permission = await Geolocator.requestPermission();
      if (permission == LocationPermission.denied) return;
    }

    Position position = await Geolocator.getCurrentPosition();
    setState(() {
      _position = position;
      _locationName = "West Lake, Hangzhou"; // Simplified for demo
    });
  }

  Future<void> _pickImage() async {
    final picker = ImagePicker();
    final pickedFile = await picker.pickImage(source: ImageSource.camera);
    if (pickedFile != null) {
      setState(() => _image = File(pickedFile.path));
    }
  }

  Future<void> _submit() async {
    if (_image == null || _position == null) return;

    setState(() => _isLoading = true);

    try {
      final authService = Provider.of<AuthService>(context, listen: false);
      final storageService = Provider.of<StorageService>(context, listen: false);
      final blockchainService = Provider.of<BlockchainService>(context, listen: false);

      final String userId = authService.currentUser!.uid;
      final String imageHash = sha256.convert(await _image!.readAsBytes()).toString();

      // 1. Upload to Storage
      final String imageUrl = await storageService.uploadImage(userId, _image!);

      // 2. Submit to Blockchain (BSC Testnet)
      final String txHash = await blockchainService.submitCheckIn(
        userId: userId,
        locationName: _locationName,
        latitude: _position!.latitude,
        longitude: _position!.longitude,
        photoHash: imageHash,
      );

      // 3. Save to Firestore
      final record = CheckInRecord(
        id: DateTime.now().millisecondsSinceEpoch.toString(),
        userId: userId,
        username: authService.currentUser!.email ?? "User",
        timestamp: DateTime.now(),
        locationName: _locationName,
        latitude: _position!.latitude,
        longitude: _position!.longitude,
        imageUrl: imageUrl,
        imageHash: imageHash,
        txHash: txHash,
      );

      await storageService.saveCheckIn(record);

      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text("Check-in successful! TxHash: $txHash")),
      );
      Navigator.pop(context);
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text("Error: $e")),
      );
    } finally {
      setState(() => _isLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("New Check-in")),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            GestureDetector(
              onTap: _pickImage,
              child: Container(
                height: 300,
                width: double.infinity,
                decoration: BoxDecoration(
                  color: Colors.grey[200],
                  borderRadius: BorderRadius.circular(24),
                ),
                child: _image == null
                    ? const Icon(Icons.camera_alt, size: 64, color: Colors.grey)
                    : ClipRRect(
                        borderRadius: BorderRadius.circular(24),
                        child: Image.file(_image!, fit: BoxFit.cover),
                      ),
              ),
            ),
            const SizedBox(height: 32),
            _buildInfoRow(Icons.location_on_outlined, "Location", _locationName),
            const SizedBox(height: 16),
            _buildInfoRow(Icons.access_time, "Time", DateTime.now().toString()),
            const SizedBox(height: 48),
            _isLoading
                ? const CircularProgressIndicator()
                : ElevatedButton(
                    onPressed: _image != null ? _submit : null,
                    child: const Text("Submit Check-in to Blockchain"),
                  ),
          ],
        ),
      ),
    );
  }

  Widget _buildInfoRow(IconData icon, String label, String value) {
    return Row(
      children: [
        Icon(icon, color: Theme.of(context).primaryColor),
        const SizedBox(width: 16),
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
            Text(value, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          ],
        ),
      ],
    );
  }
}
