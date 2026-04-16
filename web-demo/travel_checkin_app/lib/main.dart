import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:travel_checkin_app/services/auth_service.dart';
import 'package:travel_checkin_app/services/storage_service.dart';
import 'package:travel_checkin_app/services/blockchain_service.dart';
import 'package:travel_checkin_app/theme/app_theme.dart';
import 'package:travel_checkin_app/views/login_view.dart';
import 'package:travel_checkin_app/views/home_view.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  // Firebase.initializeApp() would go here in a real project
  runApp(const TravelCheckInApp());
}

class TravelCheckInApp extends StatelessWidget {
  const TravelCheckInApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        Provider<AuthService>(create: (_) => AuthService()),
        Provider<StorageService>(create: (_) => StorageService()),
        Provider<BlockchainService>(create: (_) => BlockchainService()),
      ],
      child: MaterialApp(
        title: 'Travel Check-In',
        theme: AppTheme.lightTheme,
        darkTheme: AppTheme.darkTheme,
        themeMode: ThemeMode.system, // Support dark mode automatically
        debugShowCheckedModeBanner: false,
        home: const AuthWrapper(),
      ),
    );
  }
}

class AuthWrapper extends StatelessWidget {
  const AuthWrapper({super.key});

  @override
  Widget build(BuildContext context) {
    final authService = Provider.of<AuthService>(context);
    return StreamBuilder(
      stream: authService.userStream,
      builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.active) {
          final user = snapshot.data;
          return user == null ? const LoginView() : const HomeView();
        }
        return const Scaffold(
          body: Center(child: CircularProgressIndicator()),
        );
      },
    );
  }
}
