import 'package:cloud_firestore/cloud_firestore.dart';

class CheckInRecord {
  final String id;
  final String userId;
  final String username;
  final DateTime timestamp;
  final String locationName;
  final double latitude;
  final double longitude;
  final String imageUrl;
  final String imageHash;
  final String? txHash; // Blockchain transaction hash

  CheckInRecord({
    required this.id,
    required this.userId,
    required this.username,
    required this.timestamp,
    required this.locationName,
    required this.latitude,
    required this.longitude,
    required this.imageUrl,
    required this.imageHash,
    this.txHash,
  });

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'userId': userId,
      'username': username,
      'timestamp': timestamp,
      'locationName': locationName,
      'latitude': latitude,
      'longitude': longitude,
      'imageUrl': imageUrl,
      'imageHash': imageHash,
      'txHash': txHash,
    };
  }

  factory CheckInRecord.fromMap(Map<String, dynamic> map, String id) {
    return CheckInRecord(
      id: id,
      userId: map['userId'] ?? '',
      username: map['username'] ?? '',
      timestamp: (map['timestamp'] as Timestamp).toDate(),
      locationName: map['locationName'] ?? '',
      latitude: (map['latitude'] as num).toDouble(),
      longitude: (map['longitude'] as num).toDouble(),
      imageUrl: map['imageUrl'] ?? '',
      imageHash: map['imageHash'] ?? '',
      txHash: map['txHash'],
    );
  }
}
