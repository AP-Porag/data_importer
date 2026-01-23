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
        <div className="max-w-3xl mx-auto text-center">
            {files.length < 1 && (
                <label htmlFor="uploadFile1"
                       className="bg-white text-slate-500 font-semibold text-base rounded max-w-md h-52 flex flex-col items-center justify-center cursor-pointer border-2 border-gray-300 border-dashed mx-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-11 mb-3 fill-gray-500" viewBox="0 0 32 32">
                        <path
                            d="M23.75 11.044a7.99 7.99 0 0 0-15.5-.009A8 8 0 0 0 9 27h3a1 1 0 0 0 0-2H9a6 6 0 0 1-.035-12 1.038 1.038 0 0 0 1.1-.854 5.991 5.991 0 0 1 11.862 0A1.08 1.08 0 0 0 23 13a6 6 0 0 1 0 12h-3a1 1 0 0 0 0 2h3a8 8 0 0 0 .75-15.956z"
                            data-original="#000000"/>
                        <path
                            d="M20.293 19.707a1 1 0 0 0 1.414-1.414l-5-5a1 1 0 0 0-1.414 0l-5 5a1 1 0 0 0 1.414 1.414L15 16.414V29a1 1 0 0 0 2 0V16.414z"
                            data-original="#000000"/>
                    </svg>
                    Upload file

                    {/*<input type="file" id='uploadFile1' className=""/>*/}
                    <input
                        id='uploadFile1'
                        type="file"
                        multiple
                        accept=".txt"
                        onChange={e => setFiles([...e.target.files])}
                        className="hidden w-full"
                    />
                    <p className="text-xs font-medium text-slate-400 mt-2">Only tab separated txt files are Allowed.</p>
                </label>
            )}

            {files.length > 0 && (
                <p className="text-red-500 mb-5">{files.length} Files Selected and Ready to Import.</p>
            )}

            {files.length > 0 && (
                <div className="flex flex-wrap justify-between p-3 border rounded">
                    {files.map((file, index) => (
                        <p key={index} className="text-indigo-600 text-left"><span className="font-semibold text-red-500">{index+1}.</span> {file.name}</p>
                    ))}
                </div>
            )}

            <button
                onClick={handleUpload}
                className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400 mt-5 cursor-pointer"
                disabled={files.length < 1}
            >
                Upload & Import
            </button>

            <div className="mt-6 space-y-3">
                {results.length === 0 && files.length > 0 && buttonClicked !== 0 && (
                    <p className="text-red-500 mb-5">Importing files...</p>
                )}
                {results.length > 0 && (
                    <p className="text-red-500 mb-5">{results.length} files imported successfully!</p>
                )}
                {results.map((r, i) => (
                    <div key={i} className="p-3 border rounded">
                        <div className="flex justify-between">
                            <p className="font-semibold">{r.file}</p>
                        </div>
                        {r.error
                            ? <p className="text-red-500">{r.error}</p>
                            : <div>
                                <p className="text-green-600">
                                    Imported {r.rows.toLocaleString()} rows into {r.table}
                                </p>
                                <p className="mb-2 font-semibold text-green-600">Total Headers: ${r.headers.split(',').length}</p>
                                <p className="text-green-500">
                                    Headers: {r.headers.join(', ')}
                                </p>
                            </div>

                        }
                    </div>
                ))}
            </div>
        </div>
    );
}
