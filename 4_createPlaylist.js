//Exercise 4: Create Playlist Function
//Objective: Write a function that creates a playlist object with song management capabilities

function createPlaylist(name) {
    //check name validty
    if (typeof name !== 'string' || name.trim() === '') {
        return null;
    }

    //remove whitespaces from name using trim
    name = name.trim();

    //create playlist object
    const playlist = {
    name,

    //empty song array
    songs: [],
    addSong(song) {
        //check song validity
        if (typeof song !== 'string' || song.trim() === '') {
            return false;
        }

        //trim song and push result to array
        this.songs.push(song.trim());
            return true;
        },
        getSongCount() {
            return this.songs.length;
        }
    };

    return playlist;
}

module.exports = createPlaylist;