import React from 'react';
import styles from '../settings-modal.css';

const getAddonsUrl = () => {
    const root = typeof process !== 'undefined' && process.env && process.env.ROOT ? process.env.ROOT : '/';
    const normalizedRoot = root.endsWith('/') ? root : `${root}/`;
    return `${normalizedRoot}addons.html`;
};

const AddonsIframeContainer = () => (
    <div className={styles.addonsContent}>
        <iframe
            title="Addons Settings"
            className={styles.addonsIframe}
            src={getAddonsUrl()}
            sandbox="allow-scripts allow-same-origin allow-downloads"
            referrerPolicy="no-referrer"
        />
    </div>
);

export default AddonsIframeContainer;
