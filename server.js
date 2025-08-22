import express from 'express';
import fetch from 'node-fetch';

const app = express();
const PORT = 3000;


const API_KEY = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiIsImtpZCI6IjI4YTMxOGY3LTAwMDAtYTFlYi03ZmExLTJjNzQzM2M2Y2NhNSJ9.eyJpc3MiOiJzdXBlcmNlbGwiLCJhdWQiOiJzdXBlcmNlbGw6Z2FtZWFwaSIsImp0aSI6ImY2ZDVkY2JjLWEzNGQtNDAzMi05NmMwLTE1YWExY2RjMjE4MiIsImlhdCI6MTc1NTYxMjE4OCwic3ViIjoiZGV2ZWxvcGVyL2Q2ODRhYWRiLWRmMjEtODRlOS1iZmM3LTA1MTE0MGIxM2FhMiIsInNjb3BlcyI6WyJyb3lhbGUiXSwibGltaXRzIjpbeyJ0aWVyIjoiZGV2ZWxvcGVyL3NpbHZlciIsInR5cGUiOiJ0aHJvdHRsaW5nIn0seyJjaWRycyI6WyI3OC40NS45OC4xMTIiXSwidHlwZSI6ImNsaWVudCJ9XX0.xpBUNMIPNVopI6CbQSL0oLKHcDQ2EY5aahK7MmOQ-vnVcy8BGv7inaDNWDztWPAw_N5u-fHLPAYrtv2mTYcK1A";
const PLAYER_TAG = "#8CLYQ02JV";
const encodedTag = encodeURIComponent(PLAYER_TAG);

app.use(express.static('public')); 

app.get('/winrate', async (req, res) => {
    try {
        const response = await fetch(`https://api.clashroyale.com/v1/players/${encodedTag}`, {
            headers: { 'Authorization': `Bearer ${API_KEY}` }
        });

        const data = await response.json();
        console.log(data); // pico zkus nejit

        if (!response.ok) throw new Error(`Chyba API: ${response.status}`);

        const wins = data.wins;
        const losses = data.losses;
        const total = wins + losses;
        const winrate = ((wins / total) * 100).toFixed(2);

        res.json({ name: data.name, wins, losses, winrate });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => console.log(`Server běží na http://localhost:${PORT}`));
