class Song {
  final int id;
  final String title;
  final String audioUrl;
  final String? coverUrl;
  final bool isNew;
  final Singer singer;
  final Category category;

  Song({
    required this.id,
    required this.title,
    required this.audioUrl,
    this.coverUrl,
    required this.isNew,
    required this.singer,
    required this.category,
  });

  factory Song.fromJson(Map<String, dynamic> json) {
    return Song(
      id: json['id'],
      title: json['title'],
      audioUrl: json['audioUrl'],
      coverUrl: json['coverUrl'],
      isNew: json['isNew'] ?? false,
      singer: Singer.fromJson(json['singer'] ?? {}),
      category: Category.fromJson(json['category'] ?? {}),
    );
  }
}

class Singer {
  final int? id;
  final String name;
  final String? imageUrl;

  Singer({this.id, required this.name, this.imageUrl});

  factory Singer.fromJson(Map<String, dynamic> json) {
    return Singer(
      id: json['id'],
      name: json['name'] ?? 'Unknown Singer',
      imageUrl: json['imageUrl'],
    );
  }
}

class Category {
  final int? id;
  final String name;
  final String? imageUrl;

  Category({this.id, required this.name, this.imageUrl});

  factory Category.fromJson(Map<String, dynamic> json) {
    return Category(
      id: json['id'],
      name: json['name'] ?? 'Unknown Category',
      imageUrl: json['imageUrl'],
    );
  }
}
