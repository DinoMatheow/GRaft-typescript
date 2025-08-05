
interface audioPlayer {
audioVolume: number;
songDuration: number;
song: string;
details: Details;
}

interface Details{
    author: string;
    year: number;
}

const audioPlayer: audioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: 'Mess',
    details: {
        author: 'Ed Shereran',
        year: 2015
    }

}

const song = 'anotherSong';

const {song:anotherSong, songDuration:duration, details} = audioPlayer;

const {author} = details;

//console.log('song', anotherSong);
//console.log('Duration', duration);
// console.log('Author', author);

const [ , , Trunks= 'Not found'] :string[]= ['Goku', 'Vegeta'];

console.error('Personaje 3:', Trunks);


export {};