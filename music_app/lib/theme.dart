import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppTheme {
  static const Color primaryColor = Color(0xFF1DB954); // Spotify green or custom vibrant green
  static const Color scaffoldBackgroundColor = Color(0xFF121212);
  static const Color cardColor = Color(0xFF1E1E1E);
  static const Color textPrimaryColor = Colors.white;
  static const Color textSecondaryColor = Color(0xFFAAAAAA);

  static ThemeData get darkTheme {
    return ThemeData(
      brightness: Brightness.dark,
      primaryColor: primaryColor,
      scaffoldBackgroundColor: scaffoldBackgroundColor,
      cardColor: cardColor,
      textTheme: GoogleFonts.interTextTheme(
        ThemeData.dark().textTheme.copyWith(
          titleLarge: const TextStyle(color: textPrimaryColor, fontWeight: FontWeight.bold),
          titleMedium: const TextStyle(color: textPrimaryColor, fontWeight: FontWeight.w600),
          bodyLarge: const TextStyle(color: textPrimaryColor),
          bodyMedium: const TextStyle(color: textSecondaryColor),
        ),
      ),
      colorScheme: const ColorScheme.dark(
        primary: primaryColor,
        surface: cardColor,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: Colors.transparent,
        elevation: 0,
        centerTitle: true,
      ),
    );
  }
}
