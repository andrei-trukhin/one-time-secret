'use client'

import React, { useState, useEffect, useRef } from 'react';
import { Input } from './Input';

interface JsonEntry {
  id: string;
  key: string;
  value: string;
}

interface JsonEditorProps {
  onChange: (data: Record<string, string>) => void;
  labels?: {
    key: string;
    value: string;
    add: string;
    remove: string;
  };
}

export const JsonEditor: React.FC<JsonEditorProps> = ({ 
  onChange, 
  labels = { key: 'Key', value: 'Value', add: 'Add pair', remove: 'Remove' } 
}) => {
  const [entries, setEntries] = useState<JsonEntry[]>([]);
  const lastResultRef = useRef<string>('');

  useEffect(() => {
    const result: Record<string, string> = {};
    entries.forEach(entry => {
      if (entry.key) {
        result[entry.key] = entry.value;
      }
    });
    
    const resultString = JSON.stringify(result);
    if (resultString !== lastResultRef.current) {
      lastResultRef.current = resultString;
      onChange(result);
    }
  }, [entries, onChange]);

  const addEntry = () => {
    setEntries([...entries, { id: Math.random().toString(36).substring(2, 9), key: '', value: '' }]);
  };

  const removeEntry = (id: string) => {
    if (entries.length > 1) {
      setEntries(entries.filter(e => e.id !== id));
    } else {
      setEntries([{ id: Math.random().toString(36).substring(2, 9), key: '', value: '' }]);
    }
  };

  const updateEntry = (id: string, field: 'key' | 'value', val: string) => {
    setEntries(entries.map(e => e.id === id ? { ...e, [field]: val } : e));
  };

  return (
    <div className="space-y-4 w-full">
      {entries.map((entry) => (
        <div key={entry.id} className="flex flex-col sm:flex-row gap-2 items-start">
          <Input
            placeholder={labels.key}
            value={entry.key}
            onChange={(e) => updateEntry(entry.id, 'key', e.target.value)}
            required
            className="w-full sm:flex-1"
          />
          <Input
            placeholder={labels.value}
            value={entry.value}
            onChange={(e) => updateEntry(entry.id, 'value', e.target.value)}
            required
            className="w-full sm:flex-1"
          />
          <button
            type="button"
            onClick={() => removeEntry(entry.id)}
            className="w-full sm:w-auto h-10 px-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-md transition-colors text-sm font-medium"
          >
            {labels.remove}
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={addEntry}
        className="w-full h-10 border border-dashed border-zinc-300 dark:border-zinc-700 rounded-md text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
      >
        {labels.add}
      </button>
    </div>
  );
};
