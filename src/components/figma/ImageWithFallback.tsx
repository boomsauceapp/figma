// ImageWithFallback.tsx
import React from 'react';

const ImageWithFallback = ({ src, alt, fallbackSrc, ...props }) => {
    const [imgSrc, setImgSrc] = React.useState(src);

    const handleError = () => {
        setImgSrc(fallbackSrc);
    };

    return <img src={imgSrc} alt={alt} onError={handleError} {...props} />;
};

export default ImageWithFallback;