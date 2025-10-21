import React from 'react';

/**
 * ColorPicker Component
 * Komponen untuk memilih warna dominan outfit
 */
export default function ColorPicker({ 
    label, 
    colors = [], 
    onChange,
    error,
    required = false
}) {
    const predefinedColors = [
        '#FFB6C1', '#FFC0CB', '#E6E6FA', '#DDA0DD', '#D8BFD8',
        '#FF69B4', '#FF1493', '#C71585', '#DA70D6', '#BA55D3',
        '#F5F5DC', '#FFE4E1', '#FFF0F5', '#FFFAF0', '#F0E68C',
        '#FFD700', '#FFA500', '#FF6347', '#FF4500', '#DC143C',
        '#8B4513', '#A0522D', '#D2691E', '#CD853F', '#DEB887',
        '#000000', '#696969', '#808080', '#A9A9A9', '#C0C0C0',
        '#FFFFFF', '#F5F5F5', '#DCDCDC', '#D3D3D3', '#B0B0B0',
    ];

    const handleColorClick = (color) => {
        const newColors = colors.includes(color)
            ? colors.filter(c => c !== color)
            : [...colors, color];
        onChange(newColors);
    };

    return (
        <div className="mb-4">
            {label && (
                <label className="block text-gray-700 font-medium mb-2">
                    {label}
                    {required && <span className="text-pink-500 ml-1">*</span>}
                </label>
            )}
            <div className="grid grid-cols-8 sm:grid-cols-10 gap-2">
                {predefinedColors.map((color) => (
                    <button
                        key={color}
                        type="button"
                        onClick={() => handleColorClick(color)}
                        className={`w-10 h-10 rounded-lg border-2 transition-all hover:scale-110 ${
                            colors.includes(color) 
                                ? 'border-pink-500 shadow-lg scale-110' 
                                : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: color }}
                        title={color}
                    />
                ))}
            </div>
            {colors.length > 0 && (
                <div className="mt-3">
                    <p className="text-sm text-gray-600 mb-2">Selected colors:</p>
                    <div className="flex flex-wrap gap-2">
                        {colors.map((color) => (
                            <span
                                key={color}
                                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100"
                            >
                                <span 
                                    className="w-4 h-4 rounded-full mr-2 border border-gray-300" 
                                    style={{ backgroundColor: color }}
                                />
                                {color}
                            </span>
                        ))}
                    </div>
                </div>
            )}
            {error && (
                <p className="text-red-500 text-sm mt-1">{error}</p>
            )}
        </div>
    );
}