import { useState } from 'react';
import { Layout } from 'antd';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import { translations } from './locales/lang';

function App() {
  const [selectedKey, setSelectedKey] = useState('visit-report');
  const [lang, setLang] = useState('th');
  const t = translations[lang];

  return (
    <Layout style={{ minHeight: '100vh', background: '#fff' }}>
      <Sidebar
        selectedKey={selectedKey}
        onSelectMenu={(key) => setSelectedKey(key)}
        t={t}
      />

      <MainContent
        selectedKey={selectedKey}
        t={t}
      />
    </Layout>
  );
}

export default App;
