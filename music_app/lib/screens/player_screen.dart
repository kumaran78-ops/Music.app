import 'dart:ui';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:cached_network_image/cached_network_image.dart';
import '../providers/audio_provider.dart';
import 'package:audio_video_progress_bar/audio_video_progress_bar.dart';
import 'package:just_audio/just_audio.dart';

class PlayerScreen extends StatelessWidget {
  const PlayerScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final audioProvider = Provider.of<AudioProvider>(context);
    final song = audioProvider.currentSong;

    if (song == null) {
      return const Scaffold(body: Center(child: Text('No song playing')));
    }

    return Scaffold(
      body: Stack(
        children: [
          // Blurred background
          if (song.coverUrl != null)
            Container(
              decoration: BoxDecoration(
                image: DecorationImage(
                  image: CachedNetworkImageProvider(song.coverUrl!),
                  fit: BoxFit.cover,
                ),
              ),
              child: BackdropFilter(
                filter: ImageFilter.blur(sigmaX: 40.0, sigmaY: 40.0),
                child: Container(
                  color: Colors.black.withOpacity(0.5),
                ),
              ),
            )
          else
            Container(color: Theme.of(context).scaffoldBackgroundColor),
          
          SafeArea(
            child: Column(
              children: [
                // App Bar
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      IconButton(
                        icon: const Icon(Icons.keyboard_arrow_down, size: 32),
                        onPressed: () => Navigator.pop(context),
                      ),
                      const Text('Playing from New Releases', style: TextStyle(fontWeight: FontWeight.w500)),
                      IconButton(
                        icon: const Icon(Icons.more_vert),
                        onPressed: () {},
                      ),
                    ],
                  ),
                ),
                
                const Spacer(),
                
                // Artwork
                Hero(
                  tag: 'album_art_${song.id}',
                  child: Container(
                    width: MediaQuery.of(context).size.width * 0.85,
                    height: MediaQuery.of(context).size.width * 0.85,
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(20),
                      boxShadow: const [
                        BoxShadow(
                          color: Colors.black45,
                          blurRadius: 30,
                          offset: Offset(0, 20),
                        ),
                      ],
                      image: song.coverUrl != null
                          ? DecorationImage(
                              image: CachedNetworkImageProvider(song.coverUrl!),
                              fit: BoxFit.cover,
                            )
                          : null,
                      color: Theme.of(context).cardColor,
                    ),
                    child: song.coverUrl == null ? const Icon(Icons.music_note, size: 100) : null,
                  ),
                ),
                
                const Spacer(),
                
                // Song Info
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 32.0),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              song.title,
                              style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Colors.white),
                              overflow: TextOverflow.ellipsis,
                            ),
                            const SizedBox(height: 8),
                            Text(
                              song.singer.name,
                              style: const TextStyle(fontSize: 18, color: Colors.white70),
                            ),
                          ],
                        ),
                      ),
                      IconButton(
                        icon: const Icon(Icons.favorite_border, color: Colors.white),
                        onPressed: () {},
                      ),
                    ],
                  ),
                ),
                
                const SizedBox(height: 20),
                
                // Progress Bar
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 32.0),
                  child: StreamBuilder<Duration>(
                    stream: audioProvider.audioPlayer.positionStream,
                    builder: (context, snapshot) {
                      final position = snapshot.data ?? Duration.zero;
                      final duration = audioProvider.audioPlayer.duration ?? Duration.zero;
                      return ProgressBar(
                        progress: position,
                        total: duration,
                        progressBarColor: Colors.white,
                        baseBarColor: Colors.white.withOpacity(0.24),
                        bufferedBarColor: Colors.white.withOpacity(0.24),
                        thumbColor: Colors.white,
                        onSeek: (duration) {
                          audioProvider.audioPlayer.seek(duration);
                        },
                      );
                    },
                  ),
                ),
                
                const SizedBox(height: 20),
                
                // Controls
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 32.0),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                    children: [
                      IconButton(
                        icon: const Icon(Icons.shuffle, color: Colors.white70),
                        onPressed: () {},
                      ),
                      IconButton(
                        icon: const Icon(Icons.skip_previous, size: 40, color: Colors.white),
                        onPressed: () => audioProvider.playPrevious(),
                      ),
                      StreamBuilder<PlayerState>(
                        stream: audioProvider.audioPlayer.playerStateStream,
                        builder: (context, snapshot) {
                          final playerState = snapshot.data;
                          final processingState = playerState?.processingState;
                          final playing = playerState?.playing;
                          if (processingState == ProcessingState.loading || processingState == ProcessingState.buffering) {
                            return Container(
                              margin: const EdgeInsets.all(8.0),
                              width: 64.0,
                              height: 64.0,
                              child: const CircularProgressIndicator(),
                            );
                          } else if (playing != true) {
                            return IconButton(
                              icon: const Icon(Icons.play_circle_fill),
                              iconSize: 72.0,
                              color: Colors.white,
                              onPressed: audioProvider.audioPlayer.play,
                            );
                          } else {
                            return IconButton(
                              icon: const Icon(Icons.pause_circle_filled),
                              iconSize: 72.0,
                              color: Colors.white,
                              onPressed: audioProvider.audioPlayer.pause,
                            );
                          }
                        },
                      ),
                      IconButton(
                        icon: const Icon(Icons.skip_next, size: 40, color: Colors.white),
                        onPressed: () => audioProvider.playNext(),
                      ),
                      IconButton(
                        icon: const Icon(Icons.repeat, color: Colors.white70),
                        onPressed: () {},
                      ),
                    ],
                  ),
                ),
                
                const SizedBox(height: 40),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
