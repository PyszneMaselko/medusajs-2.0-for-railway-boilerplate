import React, { useState, useCallback, useRef  } from 'react';
import { Text } from "@medusajs/ui"

const useFileUploadBox = () => {
  const [fileBlob, setFileBlob] = useState<Blob | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    const allowedTypes = ['application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const allowedExtensions = ['.doc', '.docx'];
    const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
  
    if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
      alert('Dozwolone są tylko pliki Word (.doc, .docx)');
      return;
    }

    const blob = new Blob([file], { type: file.type });
    setFileBlob(blob);
    setFileName(file.name);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return {
    fileBlob,
    dropFieldRender:(
    <div className="flex flex-col h-[97%] items-center pt-4">
      <div
        onDrop={handleDrop}
        onClick={handleClick}
        onDragOver={handleDragOver}
        className="w-full h-full border-2 border-dashed hover:border-solid border-ui-border-base hover:border-ui-border-interactive rounded-lg flex flex-col items-center justify-center text-ui-fg-base"
      >
        <Text>{fileName ? fileName : "Drop here"}</Text>
        <Text className="text-ui-fg-interactive">{fileBlob ? "Loaded successfully" : ""}</Text>
        <Text className="text-ui-fg-interactive">{fileBlob ? "Size: " + fileBlob.size / 1000 + " kb" : ""}</Text>
        
      </div>
      {/* <Input size="small" type="file" onChange={handleFileChange} className="h-10 flex items-center justify-center file:mr-4 file:py-2 file:px-4 file:rounded"/> */}
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        className="hidden"
      />

      {fileBlob && (
        <Text className="">

        </Text>
      )}
    </div>
)};
};

export default useFileUploadBox;