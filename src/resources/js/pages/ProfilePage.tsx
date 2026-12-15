import { router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import {
    ProfilePageProps,
    ProfileSection,
    InfoGrid,
    InfoCard,
    InfoLabel,
    InfoValue,
    StatCard,
    StatNumber,
    StatLabel,
    QuickActions,
    ActionCard,
    ActionIcon,
    ActionTitle,
    ActionDescription,
    SectionTitle,
    Title,
    PageContainer,
    ContentCard,
    RoleBadge,
    StatsGrid,
    TransactionItem,
    TransactionList,
    TransactionDate,
    TransactionAmount,
    TransactionDescription,
    TransactionType,
    TopupForm,
    TopupInput,
    TopupButton
} from './sources/ProfilePage';
import { useState } from 'react';

const ProfilePage: React.FC = () => {
    const { user, stats, recentTransactions } = usePage<ProfilePageProps>().props;
    const [topupAmount, setTopupAmount] = useState<number>(1000);
    const [isToppingUp, setIsToppingUp] = useState<boolean>(false);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('ru-RU').format(price);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getUserRole = (user: any): string => {
        return (user as any).roles?.[0]?.name || 'customer';
    };

    const getTransactionTypeLabel = (type: string): string => {
        const labels: Record<string, string> = {
            'topup': 'Пополнение',
            'payment': 'Оплата',
            'refund': 'Возврат',
            'compensation': 'Компенсация',
            'withdrawal': 'Списание'
        };
        return labels[type] || type;
    };

    const handleTopup = async () => {
        if (topupAmount < 100 || topupAmount > 50000) {
            alert('Сумма пополнения должна быть от 100 до 50 000 ₽');
            return;
        }

        setIsToppingUp(true);
        try {
            await router.post('/balance/topup', {
                amount: topupAmount,
                description: 'Пополнение баланса через профиль'
            });
            setTopupAmount(1000);
        } catch (error) {
            console.error('Ошибка пополнения:', error);
        } finally {
            setIsToppingUp(false);
        }
    };

    return (
        <AppLayout>
            <PageContainer>
                <ContentCard>
                    <Title>Мой профиль</Title>
                    <ProfileSection>
                        <SectionTitle>Баланс и финансы</SectionTitle>
                        <StatsGrid>
                            <StatCard $highlight>
                                <StatNumber>{formatPrice(stats.balance)} ₽</StatNumber>
                                <StatLabel>Текущий баланс</StatLabel>
                            </StatCard>
                            <StatCard>
                                <StatNumber>{formatPrice(stats.pending_payments)} ₽</StatNumber>
                                <StatLabel>Ожидает оплаты</StatLabel>
                            </StatCard>
                            <StatCard>
                                <StatNumber>{formatPrice(stats.total_spent)} ₽</StatNumber>
                                <StatLabel>Всего потрачено</StatLabel>
                            </StatCard>
                        </StatsGrid>
                        <TopupForm>
                            <h4 style={{ color: '#666' }}>Пополнить баланс (в ₽)</h4>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.5rem' }}>
                                <TopupInput
                                    type="number"
                                    min="100"
                                    max="50000"
                                    step="100"
                                    value={topupAmount}
                                    onChange={(e) => setTopupAmount(Number(e.target.value))}
                                />
                                <TopupButton
                                    onClick={handleTopup}
                                    disabled={isToppingUp}
                                >
                                    {isToppingUp ? 'Пополняем...' : `Пополнить ${formatPrice(topupAmount)} ₽`}
                                </TopupButton>
                            </div>
                            <p style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.5rem' }}>
                                Минимальная сумма: 100 ₽, максимальная: 50 000 ₽
                            </p>
                        </TopupForm>
                    </ProfileSection>
                    {recentTransactions && recentTransactions.length > 0 && (
                        <ProfileSection>
                            <SectionTitle>Последние операции</SectionTitle>
                            <TransactionList>
                                {recentTransactions.map((transaction) => (
                                    <TransactionItem key={transaction.id}>
                                        <div style={{ flex: 1 }}>
                                            <TransactionDescription>
                                                {transaction.description || 'Без описания'}
                                                {transaction.booking?.building && (
                                                    <span style={{ fontSize: '0.875rem', color: '#666', display: 'block', marginTop: '0.25rem' }}>
                                                        {transaction.booking.building.name}
                                                    </span>
                                                )}
                                            </TransactionDescription>
                                            <TransactionDate>
                                                {formatDateTime(transaction.created_at)}
                                            </TransactionDate>
                                            <TransactionType $type={transaction.type}>
                                                {getTransactionTypeLabel(transaction.type)}
                                            </TransactionType>
                                        </div>
                                        <TransactionAmount $positive={transaction.amount > 0}>
                                            {transaction.amount > 0 ? '+' : ''}{formatPrice(transaction.amount)} ₽
                                        </TransactionAmount>
                                    </TransactionItem>
                                ))}
                            </TransactionList>
                        </ProfileSection>
                    )}
                    <ProfileSection>
                        <SectionTitle>Основная информация</SectionTitle>
                        <InfoGrid>
                            <InfoCard>
                                <InfoLabel>Имя</InfoLabel>
                                <InfoValue>{user.name}</InfoValue>
                            </InfoCard>
                            <InfoCard>
                                <InfoLabel>Email</InfoLabel>
                                <InfoValue>{user.email}</InfoValue>
                            </InfoCard>
                            <InfoCard>
                                <InfoLabel>Роль</InfoLabel>
                                <InfoValue>
                                    <RoleBadge $role={getUserRole(user)}>
                                        {getUserRole(user)}
                                    </RoleBadge>
                                </InfoValue>
                            </InfoCard>
                            <InfoCard>
                                <InfoLabel>Дата регистрации</InfoLabel>
                                <InfoValue>{formatDate(user.created_at)}</InfoValue>
                            </InfoCard>
                        </InfoGrid>
                    </ProfileSection>
                    <ProfileSection>
                        <SectionTitle>Статистика бронирований</SectionTitle>
                        <StatsGrid>
                            <StatCard>
                                <StatNumber>{stats.active_bookings}</StatNumber>
                                <StatLabel>Активных броней</StatLabel>
                            </StatCard>
                            <StatCard>
                                <StatNumber>{stats.total_bookings}</StatNumber>
                                <StatLabel>Всего броней</StatLabel>
                            </StatCard>
                            <StatCard>
                                <StatNumber>{stats.cancelled_bookings}</StatNumber>
                                <StatLabel>Отменено</StatLabel>
                            </StatCard>
                        </StatsGrid>
                    </ProfileSection>

                    <ProfileSection>
                        <SectionTitle>Быстрые действия</SectionTitle>
                        <QuickActions>
                            <ActionCard href="/bookings">
                                <ActionIcon>📋</ActionIcon>
                                <ActionTitle>Мои бронирования</ActionTitle>
                                <ActionDescription>
                                    Просмотр и управление вашими бронями ({stats.active_bookings} активных)
                                </ActionDescription>
                            </ActionCard>

                            <ActionCard href="/map">
                                <ActionIcon>🗺️</ActionIcon>
                                <ActionTitle>Карта объектов</ActionTitle>
                                <ActionDescription>
                                    Выбрать и забронировать места
                                </ActionDescription>
                            </ActionCard>

                            {(getUserRole(user) === 'admin' || getUserRole(user) === 'manager') && (
                                <>
                                    <ActionCard href="/users">
                                        <ActionIcon>👥</ActionIcon>
                                        <ActionTitle>Управление пользователями</ActionTitle>
                                        <ActionDescription>
                                            Панель администратора
                                        </ActionDescription>
                                    </ActionCard>
                                    <ActionCard href="/analytics">
                                        <ActionIcon>📊</ActionIcon>
                                        <ActionTitle>Аналитика</ActionTitle>
                                        <ActionDescription>
                                            Статистика и отчеты
                                        </ActionDescription>
                                    </ActionCard>
                                </>
                            )}
                        </QuickActions>
                    </ProfileSection>
                </ContentCard>
            </PageContainer>
        </AppLayout>
    );
};

export default ProfilePage;