document.addEventListener('DOMContentLoaded', function() {
    const jsonInput = document.getElementById('jsonInput');
    const jsonOutput = document.getElementById('jsonOutput');
    const beautifyBtn = document.getElementById('beautifyBtn');
    const clearBtn = document.getElementById('clearBtn');
    const copyBtn = document.getElementById('copyBtn');
    const errorMessage = document.getElementById('errorMessage');

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 5000);
    }

    function beautifyJSON() {
        const inputText = jsonInput.value.trim();
        
        if (!inputText) {
            showError('Please enter JSON data');
            return;
        }

        try {
            const parsedJSON = JSON.parse(inputText);
            const beautifiedJSON = JSON.stringify(parsedJSON, null, 2);
            jsonOutput.textContent = beautifiedJSON;
            jsonOutput.style.color = '#333';
        } catch (error) {
            showError('Invalid JSON: ' + error.message);
            jsonOutput.textContent = '';
        }
    }

    function clearAll() {
        jsonInput.value = '';
        jsonOutput.textContent = '';
        errorMessage.style.display = 'none';
    }

    function copyToClipboard() {
        const outputText = jsonOutput.textContent;
        if (!outputText) {
            showError('No JSON to copy');
            return;
        }

        navigator.clipboard.writeText(outputText).then(() => {
            showError('JSON copied to clipboard!');
        }).catch(err => {
            showError('Failed to copy: ' + err.message);
        });
    }

    beautifyBtn.addEventListener('click', beautifyJSON);
    clearBtn.addEventListener('click', clearAll);
    copyBtn.addEventListener('click', copyToClipboard);

    jsonInput.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'Enter') {
            beautifyJSON();
        }
    });

    jsonInput.addEventListener('input', function() {
        if (errorMessage.style.display === 'block') {
            errorMessage.style.display = 'none';
        }
    });
});