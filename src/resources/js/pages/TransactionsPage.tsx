import { usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { useState } from 'react';
import {
    Container, ContentCard, Header, Title, Filters, FilterSelect, FilterInput, FilterButton,
    StatsGrid, StatCard, StatNumber, StatLabel, Table, TableHeader,
    TableHeaderCell, TableRow, TableCell, TypeBadge, StatusBadge, AmountCell,
    DateCell, EmptyState, Pagination, PaginationButton, SortButton,
    TransactionsPageProps
} from './sources/TransactionsPage';

const TransactionsPage: React.FC = () => {
    const { props } = usePage<TransactionsPageProps>();
    const { transactions, stats, filters, types } = props;
    
    const [topupAmount, setTopupAmount] = useState<string>('');

    const [localFilters, setLocalFilters] = useState({
        type: filters.type || '',
        sort: filters.sort || 'created_at',
        direction: filters.direction || 'desc'
    });

    const handleFilterChange = (key: string, value: string) => {
        setLocalFilters(prev => ({ ...prev, [key]: value }));
    };

    const applyFilters = () => {
        router.get('/transactions', localFilters, {
            preserveState: true,
            preserveScroll: true
        });
    };

    const clearFilters = () => {
        const clearedFilters = {
            type: '',
            sort: 'created_at',
            direction: 'desc'
        };
        setLocalFilters(clearedFilters);
        router.get('/transactions', clearedFilters, {
            preserveState: true,
            preserveScroll: true
        });
    };

    const handleSort = (field: string) => {
        const direction = localFilters.sort === field && localFilters.direction === 'asc' ? 'desc' : 'asc';
        const newFilters = { ...localFilters, sort: field, direction };
        setLocalFilters(newFilters);
        router.get('/transactions', newFilters, {
            preserveState: true,
            preserveScroll: true
        });
    };

    const handleTopup = (e: React.FormEvent) => {
        e.preventDefault();
        router.post('/balance/topup', {
            amount: topupAmount,
            description: 'Пополнение через ЛК'
        }, {
            preserveScroll: true,
            onSuccess: () => setTopupAmount(''),
        });
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('ru-RU').format(Math.abs(price));
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getTypeLabel = (type: string) => {
        const labels: Record<string, string> = {
            'topup': 'Пополнение',
            'payment': 'Оплата брони',
            'refund': 'Возврат средств',
            'compensation': 'Компенсация',
            'withdrawal': 'Списание'
        };
        return labels[type] || type;
    };

    const getTypeColor = (type: string) => {
        const colors: Record<string, string> = {
            'topup': '#28a745',
            'payment': '#dc3545',
            'refund': '#ffc107',
            'compensation': '#17a2b8',
            'withdrawal': '#6c757d'
        };
        return colors[type] || '#6c757d';
    };

    const getStatusLabel = (status: string) => {
        const labels: Record<string, string> = {
            'pending': 'В ожидании',
            'completed': 'Завершена',
            'failed': 'Неудачная',
            'cancelled': 'Отменена'
        };
        return labels[status] || status;
    };

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            'pending': '#ffc107',
            'completed': '#28a745',
            'failed': '#dc3545',
            'cancelled': '#6c757d'
        };
        return colors[status] || '#6c757d';
    };

    if (!transactions || !transactions.data) {
        return (
            <AppLayout>
                <Container>
                    <ContentCard>
                        <EmptyState>
                            <h3>Загрузка...</h3>
                        </EmptyState>
                    </ContentCard>
                </Container>
            </AppLayout>
        );
    };

    return (
        <AppLayout>
            <Container>
                <ContentCard>
                    <Header>
                        <Title>Транзакции</Title>
                    </Header>

                    <form onSubmit={handleTopup} style={{ margin: '2rem 0', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                        <FilterInput 
                            type="number" 
                            min="100" 
                            max="50000" 
                            value={topupAmount} 
                            onChange={(e) => setTopupAmount(e.target.value)}
                            placeholder="Сумма (от 100 ₽)"
                            required
                            style={{ width: '250px' }}
                        />
                        <FilterButton type="submit">Пополнить</FilterButton>
                    </form>

                    <StatsGrid>
                        <StatCard>
                            <StatNumber>{stats.total_count}</StatNumber>
                            <StatLabel>Всего транзакций</StatLabel>
                        </StatCard>
                        <StatCard>
                            <StatNumber>{formatPrice(stats.positive_amount)} ₽</StatNumber>
                            <StatLabel>Поступления</StatLabel>
                        </StatCard>
                        <StatCard>
                            <StatNumber>{formatPrice(Math.abs(stats.negative_amount))} ₽</StatNumber>
                            <StatLabel>Списания</StatLabel>
                        </StatCard>
                    </StatsGrid>

                    <Filters>
                        <FilterSelect 
                            value={localFilters.type}
                            onChange={(e) => handleFilterChange('type', e.target.value)}
                        >
                            <option value="">Все типы</option>
                            {types && types.map((type: string) => (
                                <option key={type} value={type}>{getTypeLabel(type)}</option>
                            ))}
                        </FilterSelect>

                        <FilterButton onClick={applyFilters}>
                            Применить
                        </FilterButton>
                        <FilterButton onClick={clearFilters} $variant="secondary">
                            Сбросить
                        </FilterButton>
                    </Filters>

                    {transactions.data.length > 0 ? (
                        <>
                            <Table>
                                <TableHeader>
                                    <tr>
                                        <TableHeaderCell>
                                            <SortButton 
                                                $active={localFilters.sort === 'id'}
                                                onClick={() => handleSort('id')}
                                            >
                                                ID
                                            </SortButton>
                                        </TableHeaderCell>
                                        <TableHeaderCell>
                                            <SortButton 
                                                $active={localFilters.sort === 'created_at'}
                                                onClick={() => handleSort('created_at')}
                                            >
                                                Дата
                                            </SortButton>
                                        </TableHeaderCell>
                                        <TableHeaderCell>Тип</TableHeaderCell>
                                        <TableHeaderCell>Сумма</TableHeaderCell>
                                        <TableHeaderCell>Описание</TableHeaderCell>
                                        <TableHeaderCell>Статус</TableHeaderCell>
                                    </tr>
                                </TableHeader>
                                <tbody>
                                    {transactions.data.map((transaction) => (
                                        <TableRow key={transaction.id}>
                                            <TableCell>#{transaction.id}</TableCell>
                                            <DateCell>{formatDate(transaction.created_at)}</DateCell>
                                            <TableCell>
                                                <TypeBadge $color={getTypeColor(transaction.type)}>
                                                    {getTypeLabel(transaction.type)}
                                                </TypeBadge>
                                            </TableCell>
                                            <AmountCell $positive={transaction.amount > 0}>
                                                {transaction.amount > 0 ? '+' : '-'}{formatPrice(transaction.amount)} ₽
                                            </AmountCell>
                                            <TableCell>
                                                <div>{transaction.description || '-'}</div>
                                            </TableCell>
                                            <TableCell>
                                                <StatusBadge $color={getStatusColor(transaction.status)}>
                                                    {getStatusLabel(transaction.status)}
                                                </StatusBadge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </tbody>
                            </Table>

                            {transactions.links.length > 3 && (
                                <Pagination>
                                    {transactions.links.map((link, index) => (
                                        <PaginationButton
                                            key={index}
                                            href={link.url || undefined}
                                            $active={link.active}
                                            disabled={!link.url}
                                        >
                                            {link.label.replace('&laquo;', '«').replace('&raquo;', '»')}
                                        </PaginationButton>
                                    ))}
                                </Pagination>
                            )}
                        </>
                    ) : (
                        <EmptyState>
                            <h3>Транзакции не найдены</h3>
                            <p>Измените параметры фильтрации или попробуйте позже</p>
                        </EmptyState>
                    )}
                </ContentCard>
            </Container>
        </AppLayout>
    );
};

export default TransactionsPage;