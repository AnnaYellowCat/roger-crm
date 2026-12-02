import styled from "styled-components";

export const HeroSection = styled.section`
    background: linear-gradient(135deg, #000000 0%, #333333 100%);
    color: #ffffff;
    padding: 6rem 2rem;
    text-align: center;
    position: relative;
    overflow: hidden;
`;

export const HeroContent = styled.div`
    max-width: 800px;
    margin: 0 auto;
    position: relative;
    z-index: 2;
`;

export const HeroTitle = styled.h1`
    font-size: 3.5rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    letter-spacing: 3px;
    
    @media (max-width: 768px) {
        font-size: 2.5rem;
    }
`;

export const HeroSubtitle = styled.p`
    font-size: 1.3rem;
    margin-bottom: 2.5rem;
    opacity: 0.9;
    line-height: 1.6;
`;

export const FeaturesSection = styled.section`
    padding: 5rem 2rem;
    background: #ffffff;
`;

export const SectionTitle = styled.h2`
    text-align: center;
    font-size: 2.5rem;
    margin-bottom: 3rem;
    color: #000000;
    font-weight: 600;
`;

export const FeaturesGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    max-width: 1200px;
    margin: 0 auto;
`;

export const FeatureCard = styled.div`
    background: #f8f9fa;
    padding: 2.5rem;
    border-radius: 12px;
    text-align: center;
    transition: transform 0.3s;
    border: 1px solid #e9ecef;
    
    &:hover {
        transform: translateY(-5px);
    }
`;

export const FeatureIcon = styled.div`
    width: 80px;
    height: 80px;
    background: #000000;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    color: #ffffff;
    font-size: 2rem;
`;

export const FeatureTitle = styled.h3`
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: #000000;
`;

export const FeatureDescription = styled.p`
    color: #666666;
    line-height: 1.6;
`;

export const StatsSection = styled.section`
    background: #000000;
    color: #ffffff;
    padding: 4rem 2rem;
`;

export const StatsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 2rem;
    max-width: 800px;
    margin: 0 auto;
    text-align: center;
`;

export const StatItem = styled.div`
    h3 {
        font-size: 2.5rem;
        margin-bottom: 0.5rem;
        font-weight: 700;
    }
    
    p {
        color: #cccccc;
        font-size: 1.1rem;
    }
`;
