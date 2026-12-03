import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { RegisterPageContainer, Card, FormGroup, Input, ErrorMessage, SubmitButton, LoginLink, Form, Label, Title } from './sources/RegisterPage';

const Register: React.FC = () => {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/register');
    };

    return (
        <AppLayout>
            <Head title="Регистрация"/>
            <RegisterPageContainer>
                <Card>
                    <Title>Создать аккаунт</Title>
                    <Form onSubmit={handleSubmit}>
                        <FormGroup>
                            <Label htmlFor="name">Имя</Label>
                            <Input
                                id="name"
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className={errors.name ? 'error' : ''}
                                required
                                autoFocus
                            />
                            {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
                        </FormGroup>
                        <FormGroup>
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className={errors.email ? 'error' : ''}
                                required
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
                                autoComplete="new-password"
                            />
                            {errors.password && <ErrorMessage>{errors.password}</ErrorMessage>}
                        </FormGroup>
                        <FormGroup>
                            <Label htmlFor="password_confirmation">Подтверждение пароля</Label>
                            <Input
                                id="password_confirmation"
                                type="password"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                className={errors.password_confirmation ? 'error' : ''}
                                required
                                autoComplete="new-password"
                            />
                            {errors.password_confirmation && <ErrorMessage>{errors.password_confirmation}</ErrorMessage>}
                        </FormGroup>
                        <SubmitButton type="submit" disabled={processing}>
                            {processing ? 'Регистрация...' : 'Зарегистрироваться'}
                        </SubmitButton>
                    </Form>
                    <LoginLink>
                        Уже есть аккаунт? <a href="/login">Войти</a>
                    </LoginLink>
                </Card>
            </RegisterPageContainer>
        </AppLayout>
    );
};

export default Register;
