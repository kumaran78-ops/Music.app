import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/models.dart';

class ApiService {
  // Update this URL if running on a real device to the IP address of the node server.
  static const String baseUrl = 'http://10.0.2.2:3000';

  static Future<List<Category>> fetchCategories() async {
    final response = await http.get(Uri.parse('$baseUrl/music/categories'));
    if (response.statusCode == 200) {
      Iterable l = json.decode(response.body);
      return List<Category>.from(l.map((model) => Category.fromJson(model)));
    } else {
      throw Exception('Failed to load categories');
    }
  }

  static Future<List<Singer>> fetchSingers() async {
    final response = await http.get(Uri.parse('$baseUrl/music/singers'));
    if (response.statusCode == 200) {
      Iterable l = json.decode(response.body);
      return List<Singer>.from(l.map((model) => Singer.fromJson(model)));
    } else {
      throw Exception('Failed to load singers');
    }
  }

  static Future<List<Song>> fetchNewSongs() async {
    final response = await http.get(Uri.parse('$baseUrl/music/songs/new'));
    if (response.statusCode == 200) {
      Iterable l = json.decode(response.body);
      return List<Song>.from(l.map((model) => Song.fromJson(model)));
    } else {
      throw Exception('Failed to load new songs');
    }
  }
}
