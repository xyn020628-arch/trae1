import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:travel_checkin_app/services/auth_service.dart';

class ProfileView extends StatelessWidget {
  const ProfileView({super.key});

  @override
  Widget build(BuildContext context) {
    final authService = Provider.of<AuthService>(context, listen: false);

    return Scaffold(
      appBar: AppBar(title: const Text("Profile")),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            const CircleAvatar(
              radius: 64,
              backgroundColor: Colors.grey,
              child: Icon(Icons.person, size: 64, color: Colors.white),
            ),
            const SizedBox(height: 16),
            Text(
              authService.currentUser?.email ?? "Traveler",
              style: Theme.of(context).textTheme.titleLarge?.copyWith(
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              "Explorer Level 5",
              style: TextStyle(color: Theme.of(context).primaryColor, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 48),
            _buildStatGrid(context),
            const SizedBox(height: 48),
            _buildProfileMenu(context, Icons.history, "Travel History", () {}),
            const SizedBox(height: 16),
            _buildProfileMenu(context, Icons.account_balance_wallet_outlined, "Wallet Balance", () {}),
            const SizedBox(height: 16),
            _buildProfileMenu(context, Icons.settings_outlined, "Settings", () {}),
            const SizedBox(height: 48),
            ElevatedButton(
              onPressed: () => authService.signOut(),
              style: ElevatedButton.styleFrom(
                backgroundColor: Colors.red[50],
                foregroundColor: Colors.red,
                elevation: 0,
              ),
              child: const Text("Log Out"),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStatGrid(BuildContext context) {
    return GridView.count(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      crossAxisCount: 3,
      childAspectRatio: 1.5,
      children: [
        _buildStatItem("Places", "12"),
        _buildStatItem("Check-ins", "48"),
        _buildStatItem("NFTs", "5"),
      ],
    );
  }

  Widget _buildStatItem(String label, String value) {
    return Column(
      children: [
        Text(value, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
        Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
      ],
    );
  }

  Widget _buildProfileMenu(BuildContext context, IconData icon, String title, VoidCallback onTap) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
        decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Colors.grey[200]!),
        ),
        child: Row(
          children: [
            Icon(icon, color: Theme.of(context).primaryColor),
            const SizedBox(width: 16),
            Expanded(child: Text(title, style: const TextStyle(fontWeight: FontWeight.bold))),
            const Icon(Icons.chevron_right, color: Colors.grey),
          ],
        ),
      ),
    );
  }
}
