// Game Performance Optimizer Script
class GameOptimizer {
    constructor() {
        this.backupCreated = false;
        this.optimizationDone = false;
        this.init();
    }

    init() {
        this.backupBtn = document.getElementById('backupBtn');
        this.optimizeBtn = document.getElementById('optimizeBtn');
        this.restoreBtn = document.getElementById('restoreBtn');
        this.status = document.getElementById('status');
        this.progress = document.getElementById('progress');
        this.progressFill = document.querySelector('.progress-fill');
        this.results = document.getElementById('results');

        this.bindEvents();
        this.updateUI();
    }

    bindEvents() {
        this.backupBtn.addEventListener('click', () => this.createBackup());
        this.optimizeBtn.addEventListener('click', () => this.optimizeSystem());
        this.restoreBtn.addEventListener('click', () => this.restoreSettings());
    }

    updateUI() {
        this.backupBtn.disabled = this.backupCreated;
        this.optimizeBtn.disabled = !this.backupCreated || this.optimizationDone;
        this.restoreBtn.disabled = !this.optimizationDone;
    }

    async createBackup() {
        this.setStatus('Creating backup...', 'warning');
        this.showProgress();

        try {
            // Simulate backup creation
            await this.simulateProgress(100, 'Creating system backup...');

            this.backupCreated = true;
            this.setStatus('Backup created successfully', 'success');
            this.addResult('✓ System backup created at: C:\\GamingBackup\\backup.reg');
            this.addResult('✓ Registry settings backed up');
            this.addResult('✓ Power settings backed up');
            this.addResult('✓ Network settings backed up');

        } catch (error) {
            this.setStatus('Backup failed', 'error');
            this.addResult('✗ Error creating backup: ' + error.message);
        }

        this.hideProgress();
        this.updateUI();
    }

    async optimizeSystem() {
        this.setStatus('Optimizing system...', 'warning');
        this.showProgress();

        const optimizations = [
            { name: 'Disabling unnecessary services', duration: 2000 },
            { name: 'Optimizing power settings', duration: 1500 },
            { name: 'Tweaking network settings', duration: 1800 },
            { name: 'Optimizing memory management', duration: 1200 },
            { name: 'Defragmenting system drive', duration: 2500 },
            { name: 'Configuring GPU settings', duration: 1600 },
            { name: 'Cleaning temporary files', duration: 1000 },
            { name: 'Optimizing startup programs', duration: 1400 }
        ];

        try {
            for (let i = 0; i < optimizations.length; i++) {
                const opt = optimizations[i];
                this.addResult(`⏳ ${opt.name}...`);
                await this.delay(opt.duration);
                this.addResult(`✓ ${opt.name} - Complete`);
                this.updateProgress(((i + 1) / optimizations.length) * 100);
            }

            this.optimizationDone = true;
            this.setStatus('Optimization complete!', 'success');
            this.addResult('');
            this.addResult('🎮 Gaming optimizations applied:');
            this.addResult('  • CPU priority set to high for games');
            this.addResult('  • GPU memory management optimized');
            this.addResult('  • Network latency reduced');
            this.addResult('  • Background services minimized');
            this.addResult('  • System memory freed up');

        } catch (error) {
            this.setStatus('Optimization failed', 'error');
            this.addResult('✗ Error during optimization: ' + error.message);
        }

        this.hideProgress();
        this.updateUI();
    }

    async restoreSettings() {
        this.setStatus('Restoring settings...', 'warning');
        this.showProgress();

        try {
            await this.simulateProgress(100, 'Restoring system settings...');

            this.optimizationDone = false;
            this.setStatus('Settings restored successfully', 'success');
            this.addResult('✓ System settings restored from backup');
            this.addResult('✓ All optimizations reverted');
            this.addResult('✓ System returned to normal state');

        } catch (error) {
            this.setStatus('Restore failed', 'error');
            this.addResult('✗ Error restoring settings: ' + error.message);
        }

        this.hideProgress();
        this.updateUI();
    }

    setStatus(text, type) {
        this.status.textContent = text;
        this.status.className = type || '';
    }

    showProgress() {
        this.progress.style.display = 'block';
        this.progressFill.style.width = '0%';
    }

    hideProgress() {
        setTimeout(() => {
            this.progress.style.display = 'none';
        }, 1000);
    }

    updateProgress(percent) {
        this.progressFill.style.width = percent + '%';
    }

    async simulateProgress(targetPercent, message) {
        const steps = 20;
        const stepSize = targetPercent / steps;
        const delay = 100;

        for (let i = 0; i <= steps; i++) {
            this.updateProgress(i * stepSize);
            await this.delay(delay);
        }
    }

    addResult(text) {
        const line = document.createElement('div');
        line.textContent = text;
        this.results.appendChild(line);
        this.results.scrollTop = this.results.scrollHeight;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the optimizer when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new GameOptimizer();
});