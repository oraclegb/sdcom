const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get('/api/stats', (req, res) => {
  res.json({
    threatsBlocked: 1247,
    vulnerabilities: 23,
    activeIncidents: 5,
    systemHealth: 98
  });
});

app.get('/api/alerts', (req, res) => {
  res.json([
    { id: 1, severity: 'critical', type: 'SQL Injection Attempt', source: '192.168.1.45', timestamp: new Date(Date.now() - 5 * 60000).toISOString(), status: 'active' },
    { id: 2, severity: 'high', type: 'Brute Force Attack', source: '10.0.0.132', timestamp: new Date(Date.now() - 12 * 60000).toISOString(), status: 'active' },
    { id: 3, severity: 'critical', type: 'Ransomware Detection', source: '172.16.0.88', timestamp: new Date(Date.now() - 18 * 60000).toISOString(), status: 'active' },
    { id: 4, severity: 'medium', type: 'Port Scan Detected', source: '203.0.113.22', timestamp: new Date(Date.now() - 25 * 60000).toISOString(), status: 'resolved' },
    { id: 5, severity: 'high', type: 'Privilege Escalation', source: '10.0.0.57', timestamp: new Date(Date.now() - 35 * 60000).toISOString(), status: 'active' },
    { id: 6, severity: 'low', type: 'Unusual Login Time', source: '192.168.5.12', timestamp: new Date(Date.now() - 50 * 60000).toISOString(), status: 'resolved' },
    { id: 7, severity: 'high', type: 'Data Exfiltration Attempt', source: '198.51.100.9', timestamp: new Date(Date.now() - 65 * 60000).toISOString(), status: 'active' },
    { id: 8, severity: 'medium', type: 'Malware Signature Match', source: '10.0.0.201', timestamp: new Date(Date.now() - 80 * 60000).toISOString(), status: 'resolved' },
    { id: 9, severity: 'critical', type: 'Zero-Day Exploit Attempt', source: '45.33.32.156', timestamp: new Date(Date.now() - 95 * 60000).toISOString(), status: 'active' },
    { id: 10, severity: 'low', type: 'Certificate Expiry Warning', source: '192.168.1.1', timestamp: new Date(Date.now() - 120 * 60000).toISOString(), status: 'resolved' }
  ]);
});

app.get('/api/activity', (req, res) => {
  const data = [];
  const base = [
    2, 1, 1, 3, 5, 8, 12, 18, 22, 30, 28, 25,
    35, 40, 32, 27, 38, 45, 42, 35, 28, 20, 14, 8
  ];
  for (let i = 0; i < 24; i++) {
    const hour = String(i).padStart(2, '0') + ':00';
    const threats = base[i] + Math.floor(Math.random() * 5);
    const blocked = Math.floor(threats * (0.85 + Math.random() * 0.1));
    data.push({ hour, threats, blocked });
  }
  res.json(data);
});

app.get('/api/systems', (req, res) => {
  res.json([
    { id: 1, name: 'Web Server 01', status: 'online', cpu: 42, memory: 67, lastScan: new Date(Date.now() - 8 * 60000).toISOString() },
    { id: 2, name: 'Database Server', status: 'warning', cpu: 78, memory: 85, lastScan: new Date(Date.now() - 15 * 60000).toISOString() },
    { id: 3, name: 'Mail Gateway', status: 'online', cpu: 31, memory: 54, lastScan: new Date(Date.now() - 5 * 60000).toISOString() },
    { id: 4, name: 'Firewall Node', status: 'online', cpu: 18, memory: 40, lastScan: new Date(Date.now() - 2 * 60000).toISOString() },
    { id: 5, name: 'VPN Concentrator', status: 'warning', cpu: 88, memory: 91, lastScan: new Date(Date.now() - 22 * 60000).toISOString() },
    { id: 6, name: 'SIEM Platform', status: 'offline', cpu: 0, memory: 0, lastScan: new Date(Date.now() - 180 * 60000).toISOString() }
  ]);
});

app.listen(PORT, () => {
  console.log(`CyberShield SOC API server running on port ${PORT}`);
});

// Serve static files from client/dist (production)
const distPath = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(distPath));
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});
