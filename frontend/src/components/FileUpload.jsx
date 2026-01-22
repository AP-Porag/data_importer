import { useState } from 'react';

export default function FileUpload() {
    const [files, setFiles] = useState([]);
    const [results, setResults] = useState([]);
    const [buttonClicked, setButtonClicked] = useState(0);

    const handleUpload = async () => {
        setButtonClicked(1);
        const formData = new FormData();
        files.forEach(f => formData.append('files', f));

        const res = await fetch('http://localhost:5000/api/import', {
            method: 'POST',
            body: formData
        });

        const data = await res.json();
        setResults(data);
        setButtonClicked(0);
    };

    return (
        <div className="max-w-3xl mx-auto">
            <input
                type="file"
                multiple
                accept=".txt"
                onChange={e => setFiles([...e.target.files])}
                className="block w-full mb-4"
            />

            <button
                onClick={handleUpload}
                className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
                disabled={buttonClicked !== 0}
            >
                Upload & Import
            </button>

            <div className="mt-6 space-y-3">
                {results.length === 0 && files.length > 0 && buttonClicked !== 0 &&(
                    <p className="text-red-500 mb-5">Importing files...</p>
                )}
                {results.length > 0 && (
                    <p className="text-red-500 mb-5">{results.length} files imported successfully!</p>
                )}
                {results.map((r, i) => (
                    <div key={i} className="p-3 border rounded">
                        <p className="font-semibold">{r.file}</p>
                        {r.error
                            ? <p className="text-red-500">{r.error}</p>
                            : <p className="text-green-600">
                                Imported {r.rows.toLocaleString()} rows into {r.table}
                            </p>
                        }
                    </div>
                ))}
            </div>
        </div>
    );
}
