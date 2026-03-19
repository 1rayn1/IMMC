

document.addEventListener('DOMContentLoaded', () => {
  const tooltip = document.createElement('div');
  tooltip.id = 'allocation-tooltip';
  tooltip.style.cssText = `
    position: fixed;
    background: rgba(0, 0, 0, 0.95);
    color: #fff;
    padding: 12px 16px;
    border-radius: 6px;
    font-size: 12px;
    line-height: 1.5;
    pointer-events: none;
    z-index: 1000;
    display: none;
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
    max-width: 250px;
    white-space: nowrap;
  `;
  document.body.appendChild(tooltip);

  // Get the heat layer
  const heatLayer = document.getElementById('heat-layer');
  
  // Wait a moment for heat cells to be created, then add hover handlers
  setTimeout(() => {
    const cells = heatLayer.querySelectorAll('.heat-cell');
    
    cells.forEach(cell => {
      // Get cell position from grid
      const row = cell.style.gridRow;
      const col = cell.style.gridColumn;
      
      if (row && col) {
        const rowNum = parseInt(row);
        const colNum = parseInt(col);

        cell.addEventListener('mouseenter', () => {
          const allocData = window.ALLOCATIONS_DATA?.find(
            a => a.row === rowNum && a.col === colNum
          );
          const allocations = allocData?.allocations || {};
          const allocEntries = Object.entries(allocations)
            .filter(([_, val]) => val > 0)
            .map(([resource, count]) => `<div>${resource}: <strong>${count}</strong></div>`)
            .join('');
          const totalResources = Object.values(allocations).reduce((a, b) => a + b, 0);
          const tooltipContent = `
            <div style="font-weight: bold; margin-bottom: 8px; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 8px;">
              Cell ${((rowNum - 1) * 20) + colNum} (Row ${rowNum}, Col ${colNum})
            </div>
            <div style="margin-bottom: 8px;">
              <div style="opacity: 0.8; font-size: 11px; margin-bottom: 4px;">RESOURCES ALLOCATED</div>
              ${allocEntries || '<div style="opacity: 0.6;">No resources allocated</div>'}
            </div>
            <div style="border-top: 1px solid rgba(255,255,255,0.3); padding-top: 8px; font-size: 11px; opacity: 0.9;">
              Total: <strong>${totalResources}</strong>
            </div>
          `;
          tooltip.innerHTML = tooltipContent;
          tooltip.style.display = 'block';
          
          // Position tooltip near cursor
          const rect = cell.getBoundingClientRect();
          const x = rect.left + rect.width / 2;
          const y = rect.top - 10;
          
          tooltip.style.left = x + 'px';
          tooltip.style.top = y + 'px';
          tooltip.style.transform = 'translate(-50%, -100%)';
          
          // Ensure tooltip stays in viewport
          const tooltipRect = tooltip.getBoundingClientRect();
          if (tooltipRect.left < 5) {
            tooltip.style.left = '15px';
            tooltip.style.transform = 'translate(0, -100%)';
          }
          if (tooltipRect.right > window.innerWidth - 5) {
            tooltip.style.left = 'auto';
            tooltip.style.right = '15px';
            tooltip.style.transform = 'translate(0, -100%)';
          }
          if (tooltipRect.top < 5) {
            tooltip.style.top = (rect.bottom + 10) + 'px';
            tooltip.style.transform = 'translate(-50%, 0)';
          }
        });
        
        cell.addEventListener('mouseleave', () => {
          tooltip.style.display = 'none';
        });
      }
    });
  }, 100);
  
  const mapElement = document.querySelector('.map');
  if (mapElement) {
    mapElement.addEventListener('mouseleave', () => {
      tooltip.style.display = 'none';
    });
  }
});
