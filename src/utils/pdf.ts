import { jsPDF } from 'jspdf';
import { BusinessApplication } from '../types';

export const generateBusinessSummaryPDF = (app: BusinessApplication) => {
  const doc = new jsPDF();
  
  // Design Layout
  doc.setFillColor(0, 0, 0); // Deep Navy (#000000)
  doc.rect(0, 0, 210, 40, 'F');

  // Header Title
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('AVONTIUM', 20, 20);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('BUSINESS FILING SUMMARY REPORT', 20, 28);
  doc.text(`APPLICATION ID: ${app.applicationId}`, 130, 25);

  // Content
  doc.setTextColor(21, 28, 39); // Slate/Navy Ink (#151C27)
  
  let y = 55;

  // Title
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Business Details', 20, y);
  doc.setLineWidth(0.5);
  doc.setDrawColor(226, 232, 240); // light gray
  doc.line(20, y + 2, 190, y + 2);
  
  y += 12;
  doc.setFontSize(10);
  
  const details = [
    { label: 'Business Name', val: app.businessName },
    { label: 'Jurisdiction State', val: app.state },
    { label: 'Entity Type', val: app.entityType },
    { label: 'Business Purpose', val: app.businessPurpose },
    { label: 'Physical Address', val: app.businessAddress },
    { label: 'Contact Email', val: app.businessEmail },
    { label: 'Contact Phone', val: app.businessPhone },
    { label: 'Filing Status', val: app.status },
    { label: 'Filing Cost Summary', val: `Platform Fee: $${app.platformFee} + State Fee: $${app.stateFilingFee} = Total: $${app.totalEstimate}` },
  ];

  details.forEach(item => {
    doc.setFont('helvetica', 'bold');
    doc.text(`${item.label}:`, 20, y);
    doc.setFont('helvetica', 'normal');
    
    // Wrap text if too long
    if (item.val.length > 60) {
      const splitText = doc.splitTextToSize(item.val, 110);
      doc.text(splitText, 75, y);
      y += (splitText.length * 5);
    } else {
      doc.text(item.val, 75, y);
      y += 7;
    }
  });

  y += 5;
  // Owners
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Owners / Members Details', 20, y);
  doc.line(20, y + 2, 190, y + 2);
  
  y += 12;
  doc.setFontSize(10);

  app.owners.forEach((owner, idx) => {
    doc.setFont('helvetica', 'bold');
    doc.text(`Owner #${idx + 1}: ${owner.fullName}`, 20, y);
    doc.setFont('helvetica', 'normal');
    doc.text(`Percentage: ${owner.ownershipPercentage}% | Role: ${owner.role}`, 20, y + 5);
    doc.text(`Email: ${owner.email} | Phone: ${owner.phone}`, 20, y + 10);
    y += 18;
  });

  y += 5;
  // Registered Agent
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Registered Agent Details', 20, y);
  doc.line(20, y + 2, 190, y + 2);
  
  y += 12;
  doc.setFontSize(10);

  if (app.registeredAgentType === 'support') {
    doc.setFont('helvetica', 'normal');
    doc.text('Selected Avontium partner registered agent network support service.', 20, y);
    y += 10;
  } else {
    doc.setFont('helvetica', 'bold');
    doc.text(`Name: ${app.registeredAgentDetails.fullName}`, 20, y);
    doc.setFont('helvetica', 'normal');
    doc.text(`Address: ${app.registeredAgentDetails.address}, ${app.registeredAgentDetails.city}, ${app.registeredAgentDetails.state} ${app.registeredAgentDetails.zip}`, 20, y + 5);
    y += 15;
  }

  // Footer Disclaimer
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('DISCLAIMER: This document is generated for POC/demo purposes only and is not legal advice.', 20, 275);

  doc.save(`Filing_Summary_${app.businessName.replace(/\s+/g, '_')}.pdf`);
};

export const generateLegalDocumentPDF = (title: string, text: string) => {
  const doc = new jsPDF();

  doc.setFillColor(0, 0, 0); // Deep Navy (#000000)
  doc.rect(0, 0, 210, 35, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('AVONTIUM LEGAL ENGINE', 20, 18);
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('COMPILED LEGAL AGREEMENT DOCUMENT', 20, 25);

  doc.setTextColor(21, 28, 39); // Slate/Navy Ink (#151C27)
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');

  const splitText = doc.splitTextToSize(text, 170);
  
  let y = 50;
  const pageHeight = 290;

  splitText.forEach((line: string) => {
    if (y > pageHeight - 20) {
      doc.addPage();
      y = 20; // reset y on new page
    }
    doc.text(line, 20, y);
    y += 6;
  });

  doc.save(`${title.replace(/\s+/g, '_')}.pdf`);
};
