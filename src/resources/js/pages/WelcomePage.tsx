import AppLayout from '@/layouts/AppLayout';
import {
    HeroSection,
    HeroContent,
    HeroTitle,
    HeroSubtitle,
    FeaturesSection,
    SectionTitle,
    FeaturesGrid,
    FeatureCard,
    FeatureIcon,
    FeatureTitle,
    FeatureDescription,
    StatsSection,
    StatsGrid,
    companyStats,
    StatItem,
    companyFeatures,
} from './sources/WelcomePage';

const WelcomePage: React.FC = () => {
    return (
        <AppLayout>
            <HeroSection>
                <HeroContent>
                    <HeroTitle>OLD ROGER</HeroTitle>
                    <HeroSubtitle>
                        Премиальная турбаза где современный комфорт встречается с природной гармонией. 
                        Идеальное место для отдыха, мероприятий и незабываемых моментов.
                    </HeroSubtitle>
                </HeroContent>
            </HeroSection>
            <FeaturesSection>
                <SectionTitle>Наши Услуги</SectionTitle>
                <FeaturesGrid>
                    {companyFeatures.map((feature, index) => (
                        <FeatureCard key={index}>
                            <FeatureIcon>{feature.icon}</FeatureIcon>
                            <FeatureTitle>{feature.title}</FeatureTitle>
                            <FeatureDescription>{feature.description}</FeatureDescription>
                        </FeatureCard>
                    ))}
                </FeaturesGrid>
            </FeaturesSection>
            <StatsSection>
                <StatsGrid>
                    {companyStats.map((stat, index) => (
                        <StatItem key={index}>
                            <h3>{stat.number}</h3>
                            <p>{stat.label}</p>
                        </StatItem>
                    ))}
                </StatsGrid>
            </StatsSection>
        </AppLayout>
    );
};

export default WelcomePage;
