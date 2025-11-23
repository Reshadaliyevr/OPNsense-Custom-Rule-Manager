
import express from 'express';
import { Client } from 'ssh2';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

app.post('/api/deploy', (req, res) => {
    const { host, username, password, rule } = req.body;

    if (!host || !username || !password || !rule) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const conn = new Client();

    conn.on('ready', () => {
        console.log('Client :: ready');

        // Use cat to append to file, reading from stdin.
        // This avoids shell escaping issues with special characters in the rule.
        const cmd = 'cat >> /usr/local/etc/suricata/rules/opnsense-custom.rules';

        conn.exec(cmd, (err, stream) => {
            if (err) {
                conn.end();
                return res.status(500).json({ success: false, message: 'SSH Execution Error: ' + err.message });
            }

            // Write the rule to the stream (stdin of the command)
            // Add a newline before and after to ensure separation
            stream.write('\n' + rule + '\n');
            stream.end();

            stream.on('close', (code, signal) => {
                console.log('Stream :: close :: code: ' + code + ', signal: ' + signal);
                conn.end();
                if (code === 0) {
                    res.json({ success: true, message: 'Rule deployed successfully' });
                } else {
                    res.status(500).json({ success: false, message: 'Command failed with exit code ' + code });
                }
            }).on('data', (data) => {
                console.log('STDOUT: ' + data);
            }).stderr.on('data', (data) => {
                console.log('STDERR: ' + data);
            });
        });
    }).on('error', (err) => {
        console.error('Connection Error:', err);
        // Don't send headers if they were already sent (e.g. inside exec callback)
        if (!res.headersSent) {
            res.status(500).json({ success: false, message: 'SSH Connection Error: ' + err.message });
        }
    }).connect({
        host: host,
        port: 22,
        username: username,
        password: password
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
