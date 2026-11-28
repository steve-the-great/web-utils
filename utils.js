// Steve's Web Utilities (MIT License)
// This repo has a list of helper functions for Website uses
// To use these utilities, you must first have your JavaScript link in your HTML as a type="module"!!
// Ex. <script type="module" src="./js/script.js"></script>
// These will not work if not on a web server, such as file://!!
// To import these utils, use "import utils from 'https://git.orangc.net/steve/web-utils/raw/branch/main/utils.js';"

const utils = {
    escapeHTML(str) {
        return str.replace(
            /[&<>'"]/g, 
            tag => ({ 
                '&': '&amp;', 
                '<': '&lt;', 
                '>': '&gt;', 
                "'": '&#39;', 
                '"': '&quot;' 
            }[tag] || tag)
        );
    },

    async fetchJSON(url, options = {}) {
        try {
            const response = await fetch(url, options);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            return await response.json();
        } catch (error) {
            console.error('Fetch error:', error);
            return null;
        }
    },

    async clipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (e) {
            console.error('Failed to copy:', e);
            return false;
        }
    }
};


// Export the utilities
export default utils;
