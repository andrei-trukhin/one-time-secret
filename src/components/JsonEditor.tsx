'use client'

import React, {useEffect, useRef, useState} from 'react';
import {blockSpacing, Button, cn, gapTokens, Input} from "@/components/atoms";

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

  const addEntry = () => {
    setEntries([...entries, { id: Math.random().toString(36).substring(2, 9), key: '', value: '' }]);
  };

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
      <div className={cn(
          'flex flex-col',
          gapTokens.md
      )}>
        {entries.map((entry) => (
            <div key={entry.id} className="flex flex-col sm:flex-row gap-2 items-center">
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
              <Button
                  onClick={() => removeEntry(entry.id)}
                  variant={"danger"}
                  size={"sm"}
              >
                {labels.remove}
              </Button>
            </div>
        ))}
        <div className={cn(
            'flex justify-center',
            blockSpacing.sm
        )}>
          <Button className={"w-1/2"} onClick={addEntry} variant={"outline"}>
            {labels.add}
          </Button>
        </div>
    </div>
  );
};
