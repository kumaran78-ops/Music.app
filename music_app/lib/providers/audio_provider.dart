import 'package:flutter/material.dart';
import 'package:just_audio/just_audio.dart';
import 'package:just_audio_background/just_audio_background.dart';
import '../models/models.dart';

class AudioProvider with ChangeNotifier {
  final AudioPlayer _audioPlayer = AudioPlayer();
  Song? _currentSong;
  List<Song> _playlist = [];

  Song? get currentSong => _currentSong;
  AudioPlayer get audioPlayer => _audioPlayer;

  AudioProvider() {
    _audioPlayer.playerStateStream.listen((state) {
      if (state.processingState == ProcessingState.completed) {
        playNext();
      }
      notifyListeners();
    });
  }

  Future<void> playSong(Song song, {List<Song>? playlist}) async {
    if (playlist != null) {
      _playlist = playlist;
    }
    _currentSong = song;
    notifyListeners();

    try {
      final audioSource = AudioSource.uri(
        Uri.parse(song.audioUrl),
        tag: MediaItem(
          id: song.id.toString(),
          album: song.category.name,
          title: song.title,
          artist: song.singer.name,
          artUri: song.coverUrl != null ? Uri.parse(song.coverUrl!) : null,
        ),
      );
      await _audioPlayer.setAudioSource(audioSource);
      _audioPlayer.play();
    } catch (e) {
      print("Error playing audio: $e");
    }
  }

  void playNext() {
    if (_playlist.isEmpty || _currentSong == null) return;
    int currentIndex = _playlist.indexWhere((s) => s.id == _currentSong!.id);
    if (currentIndex < _playlist.length - 1) {
      playSong(_playlist[currentIndex + 1]);
    }
  }

  void playPrevious() {
    if (_playlist.isEmpty || _currentSong == null) return;
    int currentIndex = _playlist.indexWhere((s) => s.id == _currentSong!.id);
    if (currentIndex > 0) {
      playSong(_playlist[currentIndex - 1]);
    }
  }

  void pause() {
    _audioPlayer.pause();
    notifyListeners();
  }

  void resume() {
    _audioPlayer.play();
    notifyListeners();
  }

  @override
  void dispose() {
    _audioPlayer.dispose();
    super.dispose();
  }
}
