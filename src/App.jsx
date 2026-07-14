import React, { useState, useCallback } from 'react';
import styled, { createGlobalStyle, ThemeProvider, keyframes } from 'styled-components';
import { Helmet } from 'react-helmet';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  html {
    scroll-behavior: smooth;
  }
  
  body {
    background-color: #0a192f;
    color: #8892b0;
    font-family: 'Calibre', 'Inter', 'San Francisco', 'SF Pro Text', -apple-system, sans-serif;
    line-height: 1.3;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }
  
  ::selection {
    background-color: #233554;
    color: #ccd6f6;
  }
  
  a {
    text-decoration: none;
  }
`;

const theme = {
  colors: {
    navy: '#0a192f',
    lightNavy: '#112240',
    lightestNavy: '#233554',
    slate: '#8892b0',
    lightSlate: '#a8b2d1',
    lightestSlate: '#ccd6f6',
    white: '#e6f1ff',
    green: '#64ffda',
  }
};

// Toast animations
const toastSlideIn = keyframes`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

const toastSlideOut = keyframes`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`;

// Toast Component
const ToastContainer = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ToastMessage = styled.div`
  background: ${theme.colors.lightNavy};
  border: 1px solid ${theme.colors.green};
  border-radius: 8px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 320px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  animation: ${props => props.$isClosing ? toastSlideOut : toastSlideIn} 0.4s ease forwards;
  
  @media (max-width: 480px) {
    min-width: auto;
    max-width: 90vw;
  }
`;

const GreenCheckCircle = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${theme.colors.green};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  
  svg {
    width: 14px;
    height: 14px;
    color: ${theme.colors.navy};
  }
`;

const ToastContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const ToastTitle = styled.span`
  color: ${theme.colors.green};
  font-size: 14px;
  font-weight: 600;
`;

const ToastSubtitle = styled.span`
  color: ${theme.colors.lightSlate};
  font-size: 12px;
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
`;

// Modal Components
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(10, 25, 47, 0.9);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
  animation: fadeIn 0.3s ease;
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

const ModalContent = styled.div`
  background: ${theme.colors.lightNavy};
  border-radius: 10px;
  padding: 30px 28px;
  max-width: 400px;
  width: 100%;
  position: relative;
  animation: slideUp 0.4s ease;
  border: 1px solid ${theme.colors.lightestNavy};
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  
  @keyframes slideUp {
    from { 
      transform: translateY(20px);
      opacity: 0;
    }
    to { 
      transform: translateY(0);
      opacity: 1;
    }
  }
  
  @media (max-width: 480px) {
    padding: 25px 20px;
    max-width: 95%;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 14px;
  background: none;
  border: none;
  color: ${theme.colors.slate};
  font-size: 28px;
  cursor: pointer;
  transition: all 0.3s;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  line-height: 1;
  
  &:hover {
    color: ${theme.colors.green};
    background: rgba(100, 255, 218, 0.08);
  }
`;

const ModalTitle = styled.h3`
  color: ${theme.colors.lightestSlate};
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 6px;
`;

const ModalSubtitle = styled.p`
  color: ${theme.colors.green};
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
  font-size: 12px;
  margin-bottom: 25px;
`;

const ContactInfo = styled.div`
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  padding: 12px 14px;
  background: ${theme.colors.navy};
  border-radius: 6px;
  transition: all 0.3s;
  border: 1px solid transparent;
  position: relative;
  
  &:hover {
    border-color: ${theme.colors.lightestNavy};
  }
  
  .icon-wrapper {
    width: 36px;
    height: 36px;
    background: rgba(100, 255, 218, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 12px;
    flex-shrink: 0;
  }
  
  svg {
    width: 16px;
    height: 16px;
    color: ${theme.colors.green};
  }
`;

const InfoText = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
`;

const InfoLabel = styled.span`
  color: ${theme.colors.slate};
  font-size: 10px;
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 2px;
`;

const InfoValue = styled.span`
  color: ${theme.colors.lightestSlate};
  font-size: 13px;
  font-weight: 500;
  word-break: break-all;
`;

const CopyButton = styled.button`
  background: rgba(100, 255, 218, 0.08);
  border: 1px solid ${theme.colors.lightestNavy};
  border-radius: 4px;
  padding: 6px 8px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-left: 8px;
  
  svg {
    width: 14px;
    height: 14px;
    color: ${theme.colors.lightSlate};
    transition: color 0.3s;
  }
  
  &:hover {
    border-color: ${theme.colors.green};
    background: rgba(100, 255, 218, 0.15);
    
    svg {
      color: ${theme.colors.green};
    }
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 10px;
  
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const PrimaryButton = styled.a`
  background: transparent;
  color: ${theme.colors.green};
  border: 1px solid ${theme.colors.green};
  border-radius: 5px;
  padding: 12px 20px;
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
  font-size: 12px;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s;
  flex: 1;
  text-align: center;
  letter-spacing: 0.5px;
  
  &:hover {
    background: rgba(100, 255, 218, 0.1);
    transform: translateY(-1px);
  }
`;

const SecondaryButton = styled.button`
  background: transparent;
  color: ${theme.colors.lightSlate};
  border: 1px solid ${theme.colors.lightSlate};
  border-radius: 5px;
  padding: 12px 20px;
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s;
  flex: 1;
  letter-spacing: 0.5px;
  
  &:hover {
    color: ${theme.colors.green};
    border-color: ${theme.colors.green};
    transform: translateY(-1px);
  }
`;

// Layout Components
const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 50px;
  
  @media (max-width: 768px) {
    padding: 0 25px;
  }
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 50px;
  height: 80px;
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(10, 25, 47, 0.85);
  backdrop-filter: blur(10px);
  z-index: 99;
  
  @media (max-width: 768px) {
    padding: 0 25px;
  }
`;

const Logo = styled.a`
  color: ${theme.colors.green};
  font-size: 28px;
  font-weight: bold;
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
  text-decoration: none;
  cursor: pointer;
`;

const NavLinks = styled.nav`
  display: flex;
  gap: 30px;
  align-items: center;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled.a`
  color: ${theme.colors.lightestSlate};
  text-decoration: none;
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
  font-size: 13px;
  cursor: pointer;
  transition: color 0.3s;
  
  &:hover {
    color: ${theme.colors.green};
  }
  
  span {
    color: ${theme.colors.green};
    margin-right: 5px;
  }
`;

const ResumeButton = styled.a`
  color: ${theme.colors.green};
  background: transparent;
  border: 1px solid ${theme.colors.green};
  border-radius: 4px;
  padding: 8px 16px;
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
  font-size: 13px;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background: rgba(100, 255, 218, 0.1);
  }
`;

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 0 50px;
  
  @media (max-width: 768px) {
    padding: 0 25px;
  }
`;

const HeroContent = styled.div`
 max-width: 1000px;
  margin: 0 auto;
  width: 100%;
  padding-top: 120px;
  
  @media (max-width: 768px) {
    padding-top: 100px;
  }
  
  @media (max-width: 480px) {
    padding-top: 90px;
  }
`;

const Greeting = styled.h1`
  color: ${theme.colors.green};
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
  font-size: 16px;
  font-weight: 400;
  margin-bottom: 20px;
`;

const Name = styled.h2`
  color: ${theme.colors.lightestSlate};
  font-size: 80px;
  font-weight: 600;
  line-height: 1.1;
  margin-bottom: 10px;
  
  @media (max-width: 768px) {
    font-size: 45px;
  }
  
  @media (max-width: 480px) {
    font-size: 36px;
  }
`;

const Tagline = styled.h3`
  color: ${theme.colors.slate};
  font-size: 80px;
  font-weight: 600;
  line-height: 1.1;
  margin-bottom: 25px;
  
  @media (max-width: 768px) {
    font-size: 45px;
  }
  
  @media (max-width: 480px) {
    font-size: 36px;
  }
`;

const Description = styled.p`
  max-width: 540px;
  font-size: 18px;
  line-height: 1.6;
  margin-bottom: 50px;
  color: ${theme.colors.slate};
`;

const CTAButton = styled.button`
  color: ${theme.colors.green};
  background: transparent;
  border: 1px solid ${theme.colors.green};
  border-radius: 4px;
  padding: 18px 32px;
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  letter-spacing: 0.5px;
  
  &:hover {
    background: rgba(100, 255, 218, 0.1);
    transform: translateY(-2px);
  }
`;

const Section = styled.section`
  padding: 100px 0;
  
  @media (max-width: 768px) {
    padding: 60px 0;
  }
`;

const SectionHeading = styled.h2`
  color: ${theme.colors.lightestSlate};
  font-size: 32px;
  font-weight: 600;
  margin-bottom: 40px;
  display: flex;
  align-items: center;
  
  &:after {
    content: '';
    display: block;
    max-width: 300px;
    width: 100%;
    height: 1px;
    background: ${theme.colors.lightestNavy};
    margin-left: 20px;
  }
  
  span {
    color: ${theme.colors.green};
    font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
    font-size: 20px;
    margin-right: 10px;
  }
  
  @media (max-width: 768px) {
    font-size: 26px;
  }
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 50px;
  
  p {
    margin-bottom: 15px;
    font-size: 16px;
    line-height: 1.7;
  }
`;

const SkillsGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(140px, 200px));
  gap: 0 10px;
  padding: 0;
  margin: 20px 0 0 0;
  list-style: none;
  
  li {
    position: relative;
    padding-left: 20px;
    margin-bottom: 10px;
    font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
    font-size: 13px;
    color: ${theme.colors.slate};
    
    &:before {
      content: '▹';
      position: absolute;
      left: 0;
      color: ${theme.colors.green};
      font-size: 14px;
    }
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled.div`
  background: ${theme.colors.lightNavy};
  padding: 35px;
  border-radius: 6px;
  transition: all 0.3s;
  border: 1px solid transparent;
  display: flex;
  flex-direction: column;
  height: 100%;
  
  &:hover {
    transform: translateY(-5px);
    border-color: ${theme.colors.lightestNavy};
    box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
  }
`;

const ProjectTitle = styled.h3`
  color: ${theme.colors.lightestSlate};
  font-size: 22px;
  margin-bottom: 20px;
  font-weight: 600;
`;

const ProjectDescription = styled.p`
  color: ${theme.colors.slate};
  font-size: 15px;
  line-height: 1.6;
  margin-bottom: 25px;
  flex-grow: 1;
`;

const ProjectTechList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 25px;
  
  span {
    color: ${theme.colors.slate};
    font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
    font-size: 12px;
  }
`;

const ProjectLinkIcons = styled.div`
  display: flex;
  gap: 15px;
  
  a {
    color: ${theme.colors.lightSlate};
    transition: color 0.3s;
    
    &:hover {
      color: ${theme.colors.green};
    }
    
    svg {
      width: 20px;
      height: 20px;
    }
  }
`;

const ContactWrapper = styled.section`
  padding: 100px 0 80px;
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    padding: 60px 25px;
  }
`;

const ContactLabel = styled.h2`
  color: ${theme.colors.green};
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
  font-size: 16px;
  font-weight: 400;
  margin-bottom: 20px;
`;

const ContactBigText = styled.h3`
  color: ${theme.colors.lightestSlate};
  font-size: 60px;
  font-weight: 600;
  margin-bottom: 20px;
  
  @media (max-width: 768px) {
    font-size: 40px;
  }
  
  @media (max-width: 480px) {
    font-size: 32px;
  }
`;

const ContactText = styled.p`
  font-size: 16px;
  line-height: 1.7;
  margin-bottom: 50px;
  color: ${theme.colors.slate};
`;

const Footer = styled.footer`
  text-align: center;
  padding: 20px;
  color: ${theme.colors.slate};
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
  font-size: 12px;
  
  a {
    color: ${theme.colors.green};
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const SocialSidebar = styled.div`
  position: fixed;
  bottom: 0;
  left: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  
  &:after {
    content: '';
    display: block;
    width: 1px;
    height: 90px;
    background: ${theme.colors.lightSlate};
  }
  
  a {
    color: ${theme.colors.lightSlate};
    transition: all 0.3s;
    
    &:hover {
      color: ${theme.colors.green};
      transform: translateY(-3px);
    }
    
    svg {
      width: 20px;
      height: 20px;
    }
  }
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const EmailSidebar = styled.div`
  position: fixed;
  bottom: 0;
  right: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  
  &:after {
    content: '';
    display: block;
    width: 1px;
    height: 90px;
    background: ${theme.colors.lightSlate};
  }
  
  a {
    color: ${theme.colors.lightSlate};
    font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
    font-size: 12px;
    writing-mode: vertical-rl;
    letter-spacing: 2px;
    transition: all 0.3s;
    
    &:hover {
      color: ${theme.colors.green};
      transform: translateY(-3px);
    }
  }
  
  @media (max-width: 768px) {
    display: none;
  }
`;

// Copy Icon SVG
function CopyIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
  );
}

// Check Icon for Toast
function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}

// Toast Hook
function useToast() {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message }]);
    
    setTimeout(() => {
      setToasts(prev => prev.map(t => t.id === id ? { ...t, closing: true } : t));
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 400);
    }, 3000);
  }, []);

  return { toasts, showToast };
}

// Contact Modal Component
function ContactModal({ isOpen, onClose, showToast }) {
  if (!isOpen) return null;

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`Successfully Copied: ${label}`);
    }).catch(() => {
      showToast(`Failed to copy: ${label}`);
    });
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose} aria-label="Close modal">
          &times;
        </CloseButton>
        
        <ModalTitle>Get In Touch</ModalTitle>
        <ModalSubtitle>Let's build something together</ModalSubtitle>
        
        <ContactInfo>
          <InfoItem>
            <div className="icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <InfoText>
              <InfoLabel>Email</InfoLabel>
              <InfoValue>fayzannn13@outlook.com</InfoValue>
            </InfoText>
            <CopyButton onClick={() => copyToClipboard('fayzannn13@outlook.com', 'Email')} aria-label="Copy email">
              <CopyIcon />
            </CopyButton>
          </InfoItem>
          
          <InfoItem>
            <div className="icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <InfoText>
              <InfoLabel>Phone</InfoLabel>
              <InfoValue>+92 330 1385126</InfoValue>
            </InfoText>
            <CopyButton onClick={() => copyToClipboard('+923301385126', 'Phone Number')} aria-label="Copy phone">
              <CopyIcon />
            </CopyButton>
          </InfoItem>
          
          <InfoItem>
            <div className="icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <InfoText>
              <InfoLabel>Location</InfoLabel>
              <InfoValue>Islamabad, Pakistan</InfoValue>
            </InfoText>
            <CopyButton onClick={() => copyToClipboard('Islamabad, Pakistan', 'Location')} aria-label="Copy location">
              <CopyIcon />
            </CopyButton>
          </InfoItem>
          
          <InfoItem>
            <div className="icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </div>
            <InfoText>
              <InfoLabel>LinkedIn</InfoLabel>
              <InfoValue>linkedin.com/in/fayzann2628</InfoValue>
            </InfoText>
            <CopyButton onClick={() => copyToClipboard('https://www.linkedin.com/in/fayzann2628', 'LinkedIn URL')} aria-label="Copy LinkedIn">
              <CopyIcon />
            </CopyButton>
          </InfoItem>
          
          <InfoItem>
            <div className="icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </div>
            <InfoText>
              <InfoLabel>GitHub</InfoLabel>
              <InfoValue>github.com/faydhan021</InfoValue>
            </InfoText>
            <CopyButton onClick={() => copyToClipboard('https://github.com/faydhan021', 'GitHub URL')} aria-label="Copy GitHub">
              <CopyIcon />
            </CopyButton>
          </InfoItem>
        </ContactInfo>
        
        <ButtonContainer>
          <PrimaryButton 
            href="mailto:fayzannn13@outlook.com?subject=Hello%20Faizan&body=Hi%20Faizan,%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect."
          >
            Mail Now
          </PrimaryButton>
        </ButtonContainer>
      </ModalContent>
    </ModalOverlay>
  );
}

// Main App Component
function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toasts, showToast } = useToast();

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
     <Helmet>
  <title>Faizan Ahmed | MERN Stack Developer</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🚀</text></svg>" />
  <meta name="description" content="Muhammad Faizan Ahmed - MERN Stack Web Developer based in Islamabad, Pakistan." />
</Helmet>
      
      <ToastContainer>
        {toasts.map(toast => (
          <ToastMessage key={toast.id} $isClosing={toast.closing}>
            <GreenCheckCircle>
              <CheckIcon />
            </GreenCheckCircle>
            <ToastContent>
              <ToastTitle>{toast.message}</ToastTitle>
            </ToastContent>
          </ToastMessage>
        ))}
      </ToastContainer>
      
      <div className="App">
        <ContactModal isOpen={isModalOpen} onClose={closeModal} showToast={showToast} />
        
        <Header>
          <Logo href="#home">FA</Logo>
          <NavLinks>
            <NavLink href="#about"><span>01.</span> About</NavLink>
            <NavLink href="#projects"><span>02.</span> Projects</NavLink>
            <NavLink href="#contact"><span>03.</span> Contact</NavLink>
            <ResumeButton href="#home">Resume</ResumeButton>
          </NavLinks>
        </Header>
        
        <SocialSidebar>
          <a href="https://github.com/faydhan021" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/fayzann2628" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </SocialSidebar>
        
        <EmailSidebar>
          <a href="mailto:fayzannn13@outlook.com">fayzannn13@outlook.com</a>
        </EmailSidebar>
        
        <main>
          <HeroSection id="home">
            <HeroContent>
              <Greeting>Hi, my name is</Greeting>
              <Name>Muhammad Faizan Ahmed.</Name>
              <Tagline>I build things for the web.</Tagline>
              <Description>
                I'm a MERN Stack Web Developer based in Islamabad, Pakistan, specializing in building 
                exceptional, responsive, and user-friendly web applications. Currently focused on 
                creating accessible, human-centered products with modern technologies.
              </Description>
              <CTAButton onClick={openModal}>Get In Touch</CTAButton>
            </HeroContent>
          </HeroSection>
          
          <Container>
            <Section id="about">
              <SectionHeading><span>01.</span> About Me</SectionHeading>
              <AboutGrid>
                <div>
                  <p>
                    Hello! I'm Faizan, a passionate MERN Stack Web Developer with hands-on experience 
                    in building responsive and user-friendly web applications. My journey in web development 
                    started with a curiosity about how things work on the internet, and it has evolved into 
                    a career where I create clean, scalable, and maintainable code.
                  </p>
                  <p>
                    I specialize in MongoDB, Express.js, React.js, and Node.js, with a strong understanding 
                    of REST APIs and modern JavaScript. I'm passionate about solving real-world problems, 
                    learning new technologies, and delivering high-quality web solutions.
                  </p>
                  <p>
                    A collaborative team player with excellent problem-solving and communication skills, 
                    I'm currently looking for new opportunities to apply my skills and grow as a developer.
                  </p>
                  <p>Here are a few technologies I've been working with recently:</p>
                  <SkillsGrid>
                    <li>JavaScript (ES6+)</li>
                    <li>React.js</li>
                    <li>Node.js</li>
                    <li>Next.js</li>
                    <li>MongoDB</li>
                    <li>Express.js</li>
                    <li>Tailwind CSS</li>
                    <li>MySQL</li>
                    <li>Bootstrap</li>
                    <li>HTML5 & CSS3</li>
                  </SkillsGrid>
                </div>
              </AboutGrid>
            </Section>
            
            <Section id="projects">
              <SectionHeading><span>02.</span> Some Things I've Built</SectionHeading>
              <ProjectsGrid>
                <ProjectCard>
                  <ProjectTitle>E-Commerce Platform</ProjectTitle>
                  <ProjectDescription>
                    A full-stack e-commerce application built with the MERN stack. Features include 
                    user authentication, product management, shopping cart, and payment integration.
                  </ProjectDescription>
                  <ProjectTechList>
                    <span>React</span>
                    <span>Node.js</span>
                    <span>MongoDB</span>
                    <span>Express</span>
                    <span>Redux</span>
                  </ProjectTechList>
                  <ProjectLinkIcons>
                    <a href="https://github.com/faydhan021" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  </ProjectLinkIcons>
                </ProjectCard>
                
                <ProjectCard>
                  <ProjectTitle>Task Management App</ProjectTitle>
                  <ProjectDescription>
                    A responsive task management application with drag-and-drop functionality, 
                    user authentication, and real-time updates.
                  </ProjectDescription>
                  <ProjectTechList>
                    <span>React</span>
                    <span>Node.js</span>
                    <span>Socket.io</span>
                    <span>MongoDB</span>
                    <span>Tailwind CSS</span>
                  </ProjectTechList>
                  <ProjectLinkIcons>
                    <a href="https://github.com/faydhan021" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  </ProjectLinkIcons>
                </ProjectCard>
                
                <ProjectCard>
                  <ProjectTitle>Weather Dashboard</ProjectTitle>
                  <ProjectDescription>
                    A weather dashboard application that displays real-time weather data using 
                    REST APIs with location search and 5-day forecast.
                  </ProjectDescription>
                  <ProjectTechList>
                    <span>React</span>
                    <span>REST API</span>
                    <span>Bootstrap</span>
                    <span>Chart.js</span>
                  </ProjectTechList>
                  <ProjectLinkIcons>
                    <a href="https://github.com/faydhan021" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  </ProjectLinkIcons>
                </ProjectCard>
                
                <ProjectCard>
                  <ProjectTitle>Blog Platform</ProjectTitle>
                  <ProjectDescription>
                    A full-stack blog platform with CRUD operations, user authentication, 
                    and comment system using Next.js SSR.
                  </ProjectDescription>
                  <ProjectTechList>
                    <span>Next.js</span>
                    <span>Node.js</span>
                    <span>MongoDB</span>
                    <span>Express</span>
                    <span>CSS3</span>
                  </ProjectTechList>
                  <ProjectLinkIcons>
                    <a href="https://github.com/faydhan021" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  </ProjectLinkIcons>
                </ProjectCard>
              </ProjectsGrid>
            </Section>
          </Container>
          
          <ContactWrapper id="contact">
            <ContactLabel>03. What's Next?</ContactLabel>
            <ContactBigText>Get In Touch</ContactBigText>
            <ContactText>
              I'm currently looking for new opportunities and my inbox is always open. 
              Whether you have a question or just want to say hi, I'll try my best to 
              get back to you!
            </ContactText>
            <CTAButton onClick={openModal}>Say Hello</CTAButton>
          </ContactWrapper>
        </main>
        
        <Footer>
          Built with React by <a href="https://github.com/faydhan021" target="_blank" rel="noopener noreferrer">Muhammad Faizan Ahmed</a> &copy; 2026
        </Footer>
      </div>
    </ThemeProvider>
  );
}

export default App;