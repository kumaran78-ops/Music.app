import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:cached_network_image/cached_network_image.dart';
import '../services/api_service.dart';
import '../models/models.dart';
import '../providers/audio_provider.dart';
import '../widgets/mini_player.dart';
import 'player_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({Key? key}) : super(key: key);

  @override
  _HomeScreenState createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  late Future<List<Category>> _categoriesFuture;
  late Future<List<Singer>> _singersFuture;
  late Future<List<Song>> _newSongsFuture;

  @override
  void initState() {
    super.initState();
    _categoriesFuture = ApiService.fetchCategories();
    _singersFuture = ApiService.fetchSingers();
    _newSongsFuture = ApiService.fetchNewSongs();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Good Evening'),
        actions: [
          IconButton(icon: const Icon(Icons.settings), onPressed: () {}),
        ],
      ),
      body: Stack(
        children: [
          SingleChildScrollView(
            physics: const BouncingScrollPhysics(),
            child: Padding(
              padding: const EdgeInsets.only(bottom: 100.0), // Space for mini player
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  _buildSectionTitle('Categories'),
                  _buildCategoriesSection(),
                  const SizedBox(height: 20),
                  _buildSectionTitle('Top Singers'),
                  _buildSingersSection(),
                  const SizedBox(height: 20),
                  _buildSectionTitle('New Releases'),
                  _buildNewSongsSection(),
                ],
              ),
            ),
          ),
          const Positioned(
            bottom: 0,
            left: 0,
            right: 0,
            child: MiniPlayer(),
          ),
        ],
      ),
    );
  }

  Widget _buildSectionTitle(String title) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
      child: Text(
        title,
        style: Theme.of(context).textTheme.titleLarge,
      ),
    );
  }

  Widget _buildCategoriesSection() {
    return FutureBuilder<List<Category>>(
      future: _categoriesFuture,
      builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.waiting) {
          return const Center(child: CircularProgressIndicator());
        } else if (snapshot.hasError) {
          return const Center(child: Text('Failed to load categories'));
        } else if (!snapshot.hasData || snapshot.data!.isEmpty) {
          return const SizedBox(height: 100, child: Center(child: Text('No categories')));
        }
        
        return SizedBox(
          height: 120,
          child: ListView.builder(
            scrollDirection: Axis.horizontal,
            physics: const BouncingScrollPhysics(),
            itemCount: snapshot.data!.length,
            itemBuilder: (context, index) {
              final category = snapshot.data![index];
              return Container(
                width: 120,
                margin: EdgeInsets.only(left: 16, right: index == snapshot.data!.length - 1 ? 16 : 0),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(16),
                  color: Theme.of(context).cardColor,
                  image: category.imageUrl != null
                      ? DecorationImage(
                          image: CachedNetworkImageProvider(category.imageUrl!),
                          fit: BoxFit.cover,
                          colorFilter: ColorFilter.mode(Colors.black.withOpacity(0.4), BlendMode.darken),
                        )
                      : null,
                ),
                child: Center(
                  child: Text(
                    category.name,
                    style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
                  ),
                ),
              );
            },
          ),
        );
      },
    );
  }

  Widget _buildSingersSection() {
    return FutureBuilder<List<Singer>>(
      future: _singersFuture,
      builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.waiting) {
          return const Center(child: CircularProgressIndicator());
        } else if (snapshot.hasError) {
          return const SizedBox.shrink();
        } else if (!snapshot.hasData || snapshot.data!.isEmpty) {
          return const SizedBox.shrink();
        }
        
        return SizedBox(
          height: 140,
          child: ListView.builder(
            scrollDirection: Axis.horizontal,
            physics: const BouncingScrollPhysics(),
            itemCount: snapshot.data!.length,
            itemBuilder: (context, index) {
              final singer = snapshot.data![index];
              return Padding(
                padding: EdgeInsets.only(left: 16, right: index == snapshot.data!.length - 1 ? 16 : 0),
                child: Column(
                  children: [
                    CircleAvatar(
                      radius: 50,
                      backgroundImage: singer.imageUrl != null ? CachedNetworkImageProvider(singer.imageUrl!) : null,
                      backgroundColor: Theme.of(context).primaryColor.withOpacity(0.2),
                      child: singer.imageUrl == null ? const Icon(Icons.person, size: 40) : null,
                    ),
                    const SizedBox(height: 8),
                    Text(singer.name, style: Theme.of(context).textTheme.bodyMedium),
                  ],
                ),
              );
            },
          ),
        );
      },
    );
  }

  Widget _buildNewSongsSection() {
    return FutureBuilder<List<Song>>(
      future: _newSongsFuture,
      builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.waiting) {
          return const Center(child: CircularProgressIndicator());
        } else if (snapshot.hasError) {
          return const Center(child: Text('Failed to load songs'));
        } else if (!snapshot.hasData || snapshot.data!.isEmpty) {
          return const Center(child: Text('No new songs available'));
        }
        
        final songs = snapshot.data!;
        
        return ListView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemCount: songs.length,
          itemBuilder: (context, index) {
            final song = songs[index];
            return ListTile(
              contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              leading: Container(
                width: 60,
                height: 60,
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(8),
                  image: song.coverUrl != null
                      ? DecorationImage(
                          image: CachedNetworkImageProvider(song.coverUrl!),
                          fit: BoxFit.cover,
                        )
                      : null,
                  color: Theme.of(context).cardColor,
                ),
                child: song.coverUrl == null ? const Icon(Icons.music_note) : null,
              ),
              title: Text(song.title, style: const TextStyle(fontWeight: FontWeight.bold)),
              subtitle: Text(song.singer.name),
              trailing: IconButton(
                icon: const Icon(Icons.play_circle_fill, color: AppTheme.primaryColor),
                onPressed: () {
                  Provider.of<AudioProvider>(context, listen: false).playSong(song, playlist: songs);
                },
              ),
              onTap: () {
                Provider.of<AudioProvider>(context, listen: false).playSong(song, playlist: songs);
                Navigator.of(context).push(MaterialPageRoute(builder: (_) => const PlayerScreen()));
              },
            );
          },
        );
      },
    );
  }
}
