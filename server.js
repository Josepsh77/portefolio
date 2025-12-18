import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = process.env.API_PORT || 3001;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const messagesFile = path.join(__dirname, 'messages.json');

app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'],
    credentials: true
}));

app.use(express.json());

// Initialiser le fichier messages.json s'il n'existe pas
if (!fs.existsSync(messagesFile)) {
    fs.writeFileSync(messagesFile, JSON.stringify([], null, 2));
}

// Route POST pour sauvegarder un message
app.post('/api/contact', async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Tous les champs sont requis' });
    }

    try {
        const messages = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
        
        const newMessage = {
            id: Date.now(),
            name,
            email,
            message,
            date: new Date().toISOString(),
            read: false
        };

        messages.unshift(newMessage); // Ajouter au début (plus récent)
        fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));

        res.status(200).json({
            message: '✓ Message reçu ! Merci de nous avoir contacté.',
            success: true
        });
    } catch (error) {
        console.error('❌ Erreur lors de la sauvegarde :', error.message);
        res.status(500).json({
            error: 'Erreur lors de la sauvegarde du message',
            details: error.message
        });
    }
});

// Route GET pour récupérer les messages (avec authentification)
app.get('/api/messages', (req, res) => {
    const { password } = req.query;

    if (!password || password !== ADMIN_PASSWORD) {
        return res.status(401).json({ error: 'Accès refusé' });
    }

    try {
        const messages = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: 'Erreur de lecture' });
    }
});

// Route POST pour marquer un message comme lu
app.post('/api/messages/:id/read', (req, res) => {
    const { password } = req.body;
    const { id } = req.params;

    if (!password || password !== ADMIN_PASSWORD) {
        return res.status(401).json({ error: 'Accès refusé' });
    }

    try {
        const messages = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
        const message = messages.find(m => m.id === parseInt(id));
        
        if (!message) {
            return res.status(404).json({ error: 'Message non trouvé' });
        }

        message.read = true;
        fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Erreur' });
    }
});

// Route DELETE pour supprimer un message
app.delete('/api/messages/:id', (req, res) => {
    const { password } = req.body;
    const { id } = req.params;

    if (!password || password !== ADMIN_PASSWORD) {
        return res.status(401).json({ error: 'Accès refusé' });
    }

    try {
        let messages = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
        messages = messages.filter(m => m.id !== parseInt(id));
        fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Erreur' });
    }
});

// Route de test
app.get('/api/health', (req, res) => {
    res.json({ status: 'API OK' });
});

app.listen(PORT, () => {
    console.log(`🚀 API de contact lancée sur http://localhost:${PORT}`);
    console.log(`📧 Admin panel: http://localhost:3001/admin`);
});
