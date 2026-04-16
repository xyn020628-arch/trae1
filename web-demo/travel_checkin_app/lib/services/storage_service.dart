import 'dart:io';
import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_storage/firebase_storage.dart';
import 'package:travel_checkin_app/models/check_in.dart';

class StorageService {
  final FirebaseFirestore _db = FirebaseFirestore.instance;
  final FirebaseStorage _storage = FirebaseStorage.instance;

  Future<String> uploadImage(String userId, File image) async {
    try {
      final String fileName = '${userId}_${DateTime.now().millisecondsSinceEpoch}.jpg';
      final Reference ref = _storage.ref().child('check_ins/$fileName');
      final UploadTask task = ref.putFile(image);
      final TaskSnapshot snapshot = await task;
      return await snapshot.ref.getDownloadURL();
    } catch (e) {
      print("Upload error: $e");
      rethrow;
    }
  }

  Future<void> saveCheckIn(CheckInRecord record) async {
    try {
      await _db.collection('check_ins').doc(record.id).set(record.toMap());
    } catch (e) {
      print("Save check-in error: $e");
      rethrow;
    }
  }

  Stream<List<CheckInRecord>> getUserCheckIns(String userId) {
    return _db
        .collection('check_ins')
        .where('userId', isEqualTo: userId)
        .orderBy('timestamp', descending: true)
        .snapshots()
        .map((snapshot) {
      return snapshot.docs.map((doc) {
        return CheckInRecord.fromMap(doc.data(), doc.id);
      }).toList();
    });
  }
}
