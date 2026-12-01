import { Link, router, usePage } from '@inertiajs/react';
import { AppLayoutProps, AuthButtons, Footer, FooterBottom, FooterContent, FooterSection, Header, HeaderContent, LayoutContainer, Logo, MainContent, Nav, NavLink, UserMenu, UserInfo, UserName, UserEmail, DropdownMenu, DropdownItem, CurrentPageProps, AuthLink, } from "./sources";

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
    const { auth } = usePage<CurrentPageProps>().props;
    const { user } = auth;

    const handleLogout = () => router.post('/logout');

    return (
        <LayoutContainer>
            <Header>
                <HeaderContent>
                    <Logo>
                        <Link href="/">OLD ROGER</Link>
                    </Logo>
                    <Nav>
                        <NavLink>
                            <Link href="/">Главная</Link>
                        </NavLink>
                        {user && (
                            <>
                                <NavLink>
                                    <Link href="/map">Карта</Link>
                                </NavLink>
                                <NavLink>
                                    <Link href="/users">Пользователи</Link>
                                </NavLink>
                                <NavLink>
                                    <Link href="/offers">Акции</Link>
                                </NavLink>
                                <NavLink>
                                    <Link href="/bookings">Брони</Link>
                                </NavLink>
                                <NavLink>
                                    <Link href="/transactions">Транзакции</Link>
                                </NavLink>
                            </>
                        )}
                    </Nav>

                    {user ? (
                        <UserMenu>
                            <UserInfo>
                                <UserName>{user.name}</UserName>
                                <UserEmail>{user.email}</UserEmail>
                            </UserInfo>
                            <DropdownMenu>
                                <DropdownItem>
                                    <Link href="/profile">Профиль</Link>
                                </DropdownItem>
                                <DropdownItem $danger onClick={handleLogout}>
                                    Выйти
                                </DropdownItem>
                            </DropdownMenu>
                        </UserMenu>
                    ) : (
                        <AuthButtons>
                            <AuthLink href="/login">Войти</AuthLink>
                            <AuthLink href="/register" $primary>Регистрация</AuthLink>
                        </AuthButtons>
                    )}
                </HeaderContent>
            </Header>

            <MainContent>{children}</MainContent>

            <Footer>
                <FooterContent>
                    <FooterSection>
                        <h3>OLD ROGER</h3>
                        <p>Премиальная турбаза и точка.</p>
                        <p>Чувачок! Приходи на пикничок!</p>
                    </FooterSection>

                    <FooterSection>
                        <h3>Контакты</h3>
                        <p>+8 (800) 555-35-35</p>
                        <p>info@oldroger.ru</p>
                    </FooterSection>

                    <FooterSection>
                        <h3>Быстрые ссылки</h3>
                        <p><Link href="/">Главная</Link></p>
                        {user && <p><Link href="/map">Карта</Link></p>}
                        {user && <p><Link href="/users">Пользователи</Link></p>}
                        {user && <p><Link href="/offers">Акции</Link></p>}
                        {user && <p><Link href="/bookings">Брони</Link></p>}
                        {user && <p><Link href="/transactions">Транзакции</Link></p>}
                    </FooterSection>
                </FooterContent>

                <FooterBottom>
                    <p>&copy; 2026 OLD ROGER. Все права защищены.</p>
                </FooterBottom>
            </Footer>
        </LayoutContainer>
    );
};

export default AppLayout;
