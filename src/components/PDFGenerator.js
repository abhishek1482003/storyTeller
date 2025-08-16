import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

class PDFGenerator {
  static async generatePDF(story) {
    try {
      console.log('Starting PDF generation for story:', story.title);
      
      // Wait for all images to load before generating PDF
      console.log('Preloading images for PDF...');
      const imagePromises = story.pages.map((page, index) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            console.log(`Image ${index + 1} loaded for PDF`);
            resolve(img);
          };
          img.onerror = () => {
            console.warn(`Failed to load image ${index + 1} for PDF`);
            resolve(null);
          };
          img.src = page.imageUrl;
        });
      });

      await Promise.all(imagePromises);
      console.log('All images preloaded for PDF generation');
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      const contentWidth = pageWidth - (2 * margin);
      const contentHeight = pageHeight - (2 * margin);

      // Add title page
      pdf.setFontSize(24);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(102, 126, 234);
      const titleWidth = pdf.getTextWidth(story.title);
      pdf.text(story.title, (pageWidth - titleWidth) / 2, 60);

      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(100, 100, 100);
      const subtitle = 'A Magical Story Created with AI';
      const subtitleWidth = pdf.getTextWidth(subtitle);
      pdf.text(subtitle, (pageWidth - subtitleWidth) / 2, 80);

      // Add pages
      for (let i = 0; i < story.pages.length; i++) {
        if (i > 0) {
          pdf.addPage();
        }

        const page = story.pages[i];
        
        // Add page number
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(100, 100, 100);
        pdf.text(`Page ${i + 1}`, margin, pageHeight - 10);

        // Add image
        try {
          // Create a canvas-based placeholder image that works with PDF
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          canvas.width = 400;
          canvas.height = 300;
          
          // Create a gradient background based on page number
          const colors = [
            ['#667eea', '#764ba2'], // Blue to purple
            ['#28a745', '#20c997'], // Green to teal
            ['#ffc107', '#fd7e14'], // Yellow to orange
            ['#dc3545', '#e83e8c'], // Red to pink
            ['#6f42c1', '#8e44ad']  // Purple to violet
          ];
          
          const colorPair = colors[i % colors.length];
          const gradient = ctx.createLinearGradient(0, 0, 400, 300);
          gradient.addColorStop(0, colorPair[0]);
          gradient.addColorStop(1, colorPair[1]);
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, 400, 300);
          
          // Add decorative elements
          ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
          
          // Draw stars/circles
          for (let j = 0; j < 5; j++) {
            ctx.beginPath();
            ctx.arc(50 + j * 80, 50 + (j % 2) * 100, 15 + j * 2, 0, 2 * Math.PI);
            ctx.fill();
          }
          
          // Draw a sun/moon
          ctx.beginPath();
          ctx.arc(350, 80, 25, 0, 2 * Math.PI);
          ctx.fill();
          
          // Add main text
          ctx.fillStyle = 'white';
          ctx.font = 'bold 28px Arial';
          ctx.textAlign = 'center';
          ctx.fillText('Story Illustration', 200, 140);
          
          // Add page number
          ctx.font = 'bold 20px Arial';
          ctx.fillText(`Page ${i + 1}`, 200, 170);
          
          // Add decorative text
          ctx.font = '16px Arial';
          ctx.fillText('Magical Adventures', 200, 200);
          
          // Add some sparkles
          ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          for (let k = 0; k < 8; k++) {
            ctx.fillRect(30 + k * 45, 220 + (k % 2) * 20, 3, 3);
          }
          
          // Convert canvas to base64 image
          const imgData = canvas.toDataURL('image/png', 1.0);
          
          // Calculate image dimensions to fit on page
          const imgAspectRatio = 400 / 300;
          let imgWidth = contentWidth * 0.8;
          let imgHeight = imgWidth / imgAspectRatio;
          
          if (imgHeight > contentHeight * 0.6) {
            imgHeight = contentHeight * 0.6;
            imgWidth = imgHeight * imgAspectRatio;
          }

          const imgX = (pageWidth - imgWidth) / 2;
          const imgY = margin + 20;

          // Add the image to PDF
          pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth, imgHeight);
          
          console.log(`Successfully added image for page ${i + 1}`);
          
        } catch (error) {
          console.warn('Failed to create image for PDF:', error);
          // Add a simple colored rectangle as fallback
          pdf.setFillColor(102, 126, 234);
          pdf.rect(margin, margin + 20, contentWidth * 0.8, 100, 'F');
          
          // Add placeholder text
          pdf.setFontSize(16);
          pdf.setFont('helvetica', 'bold');
          pdf.setTextColor(255, 255, 255);
          pdf.text('Story Illustration', margin + 10, margin + 70);
          pdf.setFontSize(12);
          pdf.text(`Page ${i + 1}`, margin + 10, margin + 85);
        }

        // Add text
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(50, 50, 50);
        
        const textY = margin + (contentHeight * 0.7);
        const maxTextWidth = contentWidth - 10;
        
        // Split text into lines that fit the page width
        const words = page.text.split(' ');
        let lines = [];
        let currentLine = '';

        for (let word of words) {
          const testLine = currentLine ? currentLine + ' ' + word : word;
          const testWidth = pdf.getTextWidth(testLine);
          
          if (testWidth > maxTextWidth && currentLine) {
            lines.push(currentLine);
            currentLine = word;
          } else {
            currentLine = testLine;
          }
        }
        if (currentLine) {
          lines.push(currentLine);
        }

        // Add text lines
        let lineY = textY;
        for (let line of lines) {
          if (lineY > pageHeight - margin - 20) {
            // If text doesn't fit, add a new page
            pdf.addPage();
            lineY = margin + 20;
          }
          pdf.text(line, margin, lineY);
          lineY += 8;
        }
      }

      // Save the PDF
      const fileName = `${story.title.replace(/[^a-zA-Z0-9]/g, '_')}_storybook.pdf`;
      pdf.save(fileName);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  }

  static async generatePDFFromElement(element, story) {
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      
      const imgWidth = pageWidth - 20;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
      pdf.save(`${story.title.replace(/[^a-zA-Z0-9]/g, '_')}_storybook.pdf`);
      
    } catch (error) {
      console.error('Error generating PDF from element:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  }

  // Test function to verify image generation works
  static async testImageGeneration() {
    try {
      console.log('Testing image generation...');
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      
      // Create a simple test image
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 300;
      canvas.height = 200;
      
      // Fill with a simple color
      ctx.fillStyle = '#667eea';
      ctx.fillRect(0, 0, 300, 200);
      
      // Add text
      ctx.fillStyle = 'white';
      ctx.font = 'bold 24px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Test Image', 150, 100);
      
      const imgData = canvas.toDataURL('image/png');
      
      // Add to PDF
      pdf.addImage(imgData, 'PNG', margin, margin, 100, 70);
      pdf.text('Test PDF with Image', margin, pageHeight - margin);
      
      pdf.save('test_image.pdf');
      console.log('Test PDF generated successfully!');
      
    } catch (error) {
      console.error('Test image generation failed:', error);
      alert('Image generation test failed: ' + error.message);
    }
  }
}

export default PDFGenerator;
