import { ImagePlus, FileText } from 'lucide-react';

const FileUpload = ({
  label,
  accept = 'image/*',
  multiple = false,
  onChange,
  hint,
  selectedFiles = [],
  variant = 'image',
  className = '',
  buttonText,
}) => {
  const Icon = variant === 'file' ? FileText : ImagePlus;
  const displayLabel = buttonText || (multiple ? 'Add Gallery Images' : label || 'Upload Image');

  const handleChange = (e) => {
    onChange?.(e);
    e.target.value = '';
  };

  const fileNames = Array.isArray(selectedFiles)
    ? selectedFiles.map((f) => (typeof f === 'string' ? f : f?.name)).filter(Boolean)
    : selectedFiles?.name
      ? [selectedFiles.name]
      : [];

  return (
    <div className={className}>
      {label && (
        <span className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </span>
      )}
      {hint && <p className="text-xs text-gray-500 mb-2">{hint}</p>}

      <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-dashed border-primary-500/30 hover:border-primary-500/60 hover:bg-primary-500/5 cursor-pointer transition-all text-sm font-medium text-primary-500 w-full sm:w-auto justify-center sm:justify-start">
        <Icon className="w-4 h-4 flex-shrink-0" />
        {displayLabel}
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={handleChange}
        />
      </label>

      {fileNames.length > 0 && (
        <div className="mt-2 space-y-1">
          {fileNames.map((name, i) => (
            <p key={i} className="text-xs text-gray-500 truncate">
              Selected: {name}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
