
import { useState, useEffect } from 'react';
import './App.css';

function App() {

  const [offsetX, setOffsetX] = useState(5);
  const [offsetY, setOffsetY] = useState(5);
  const [blurRadius, setBlurRadius] = useState(10);
  const [spreadRadius, setSpreadRadius] = useState(0);
  const [shadowColor, setShadowColor] = useState('#000000');
  const [opacity, setOpacity] = useState(0.5);
  const [inset, setInset] = useState(false);
  

  const [isCopied, setIsCopied] = useState(false);
  const [previewMode, setPreviewMode] = useState('box'); // 
  
  const hexToRgba = (hex) => {
    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  const finalColor = hexToRgba(shadowColor);

  
 
  const boxShadowString = `${inset ? 'inset ' : ''}${offsetX}px ${offsetY}px ${blurRadius}px ${spreadRadius}px ${finalColor}`;
  const boxCssCodeString = `box-shadow: ${boxShadowString};`;

 
  const textShadowString = `${offsetX}px ${offsetY}px ${blurRadius}px ${finalColor}`;
  const textCssCodeString = `text-shadow: ${textShadowString};`;

  // Selección del código CSS según el modo de vista
  const cssCodeString = previewMode === 'box' ? boxCssCodeString : textCssCodeString;

  // 5. Función para copiar el código al portapapeles
  const copyCode = () => {
    navigator.clipboard.writeText(cssCodeString)
      .then(() => {
        setIsCopied(true);
      })
      .catch(err => console.error('Error al copiar: ', err));
  };

  
  useEffect(() => {
    let timeoutId;
    if (isCopied) {
      timeoutId = setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    }
    return () => {
      clearTimeout(timeoutId);
    };
  }, [isCopied]);

  // 7. Función para alternar entre modos de vista
  const togglePreview = () => {
    setPreviewMode(currentMode => (currentMode === 'box' ? 'text' : 'box'));
  };

  const toggleButtonText = previewMode === 'box' ? 'Cambiar a Texto' : 'Cambiar a Caja';

  return (
    <>
      <h1>Generador de Sombras (CSS)</h1>
      <div className="container">
        <div className="controls">
          
          <div className="control-group">
            <label htmlFor="offsetX">Desplazamiento X: <span className="slider-value">{offsetX}px</span></label>
            <input
              type="range"
              id="offsetX"
              min="-50" max="50"
              value={offsetX}
              onChange={(e) => setOffsetX(e.target.value)}
            />
          </div>

          <div className="control-group">
            <label htmlFor="offsetY">Desplazamiento Y: <span className="slider-value">{offsetY}px</span></label>
            <input
              type="range"
              id="offsetY"
              min="-50" max="50"
              value={offsetY}
              onChange={(e) => setOffsetY(e.target.value)}
            />
          </div>

          <div className="control-group">
            <label htmlFor="blurRadius">Desenfoque (Blur): <span className="slider-value">{blurRadius}px</span></label>
            <input
              type="range"
              id="blurRadius"
              min="0" max="100"
              value={blurRadius}
              onChange={(e) => setBlurRadius(e.target.value)}
            />
          </div>

         
          <div className="control-group">
            <label 
              htmlFor="spreadRadius" 
              className={previewMode === 'text' ? 'disabled-label' : ''}
            >
              Expansión (Spread): <span className="slider-value">{spreadRadius}px</span>
            </label>
            <input
              type="range"
              id="spreadRadius"
              min="-20" max="50"
              value={spreadRadius}
              onChange={(e) => setSpreadRadius(e.target.value)}
              disabled={previewMode === 'text'} 
            />
          </div>
          
          <div className="control-group">
            <label htmlFor="opacity">Opacidad: <span className="slider-value">{opacity}</span></label>
            <input
              type="range"
              id="opacity"
              min="0" max="1"
              step="0.01"
              value={opacity}
              onChange={(e) => setOpacity(e.target.value)}
            />
          </div>

          <div className="control-group">
            <label htmlFor="shadowColor">Color de Sombra:</label>
            <input
              type="color"
              id="shadowColor"
              value={shadowColor}
              onChange={(e) => setShadowColor(e.target.value)}
            />
          </div>
          
          <div className="control-group">
            <label 
              htmlFor="inset" 
              className={`checkbox-group ${previewMode === 'text' ? 'disabled-label' : ''}`} // Deshabilita el label
            >
              <input
                type="checkbox"
                id="inset"
                checked={inset}
                onChange={(e) => setInset(e.target.checked)}
                disabled={previewMode === 'text'} 
              />
              Inset (Sombra interna)
            </label>
          </div>
        </div>

        <div className="output-preview">

         
          <button onClick={togglePreview} className="toggle-button">
            {toggleButtonText}
          </button>

          
          {previewMode === 'box' ? (
            <div
              className="shadow-box"
              style={{ boxShadow: boxShadowString }}
            ></div>
          ) : (
            <div
              className="shadow-text-preview"
              style={{ textShadow: textShadowString }}
            >
              Hello World
            </div>
          )}
          
          <textarea
            id="cssCode"
            value={cssCodeString} 
            readOnly
          ></textarea>
          
          <button
            onClick={copyCode}
            className={isCopied ? 'copied' : ''}
          >
            {isCopied ? '¡Copiado!' : 'Copiar Código'}
          </button>
        </div>
      </div>
    </>
  );
}

export default App;