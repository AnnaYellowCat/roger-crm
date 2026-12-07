import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { Card, ErrorMessage, Form, FormGroup, Input, Label, PageContainer, RegisterLink, SubmitButton, Title } from './sources/LoginPage';

const Login: React.FC = () => {
    const { data, setData, post, processing, errors } = useForm({ email: '', password: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <AppLayout>
            <Head title="Вход" />
            <PageContainer>
                <Card>
                    <Title>Вход в аккаунт</Title>

                    <Form onSubmit={handleSubmit}>
                        <FormGroup>
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className={errors.email ? 'error' : ''}
                                required
                                autoFocus
                            />
                            {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
                        </FormGroup>

                        <FormGroup>
                            <Label htmlFor="password">Пароль</Label>
                            <Input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className={errors.password ? 'error' : ''}
                                required
                                autoComplete="current-password"
                            />
                            {errors.password && <ErrorMessage>{errors.password}</ErrorMessage>}
                        </FormGroup>

                        <SubmitButton type="submit" disabled={processing}> {processing ? 'Вход...' : 'Войти'} </SubmitButton>
                    </Form>

                    <RegisterLink>
                        Нет аккаунта? <a href="/register">Зарегистрироваться</a>
                    </RegisterLink>
                </Card>
            </PageContainer>
        </AppLayout>
    );
};

export default Login;
