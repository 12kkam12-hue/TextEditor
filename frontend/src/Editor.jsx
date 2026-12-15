import React, {useState} from 'react';
import Toolbar from './Toolbar.jsx';
import {api} from './api.js';
export default function Editor() {
  const [status, setStatus] = useState('مسودة محلية غير محفوظة');
  async function check() {
    try { setStatus((await api('health')).message); }
    catch { setStatus('تعذر الاتصال بالسيرفر'); }
  }
  return <main><h1>محرر النصوص</h1><Toolbar check={check}/>
    <p role="status">{status}</p>
    <textarea dir="auto" aria-label="المسودة" placeholder="مسودة للتجربة فقط، الحفظ غير متاح بعد"/>
  </main>;
}
