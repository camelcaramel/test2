import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import { parseExcelData } from '../utils/excelService';
import type { Student } from '../types';

interface ExcelUploaderProps {
    onDataLoaded: (data: Student[]) => void;
}

export const ExcelUploader: React.FC<ExcelUploaderProps> = ({ onDataLoaded }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleFile = async (file: File) => {
        setIsLoading(true);
        try {
            const data = await parseExcelData(file);
            onDataLoaded(data);
        } catch (error) {
            console.error("Error parsing excel:", error);
            alert("Failed to parse Excel file.");
        } finally {
            setIsLoading(false);
        }
    };

    const onDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const onDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    return (
        <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'
                }`}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
        >
            <input
                type="file"
                accept=".xlsx, .xls"
                onChange={onChange}
                className="hidden"
                id="excel-upload"
            />
            <label htmlFor="excel-upload" className="cursor-pointer flex flex-col items-center">
                <Upload className={`w-12 h-12 mb-4 ${isDragging ? 'text-blue-500' : 'text-gray-400'}`} />
                <span className="text-lg font-medium text-gray-700">
                    {isLoading ? 'Processing...' : 'Click to upload or drag & drop Excel file'}
                </span>
                <span className="text-sm text-gray-500 mt-2">
                    Supports .xlsx, .xls
                </span>
            </label>
        </div>
    );
};
