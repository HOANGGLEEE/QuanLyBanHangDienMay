import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../style/dangnhap.css';

const getStoredUsers = () => {
    try {
        return JSON.parse(localStorage.getItem('users') || '[]');
    } catch {
        return [];
    }
};

const DangNhap = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();

        const loginName = username.trim().toLowerCase();
        if (!loginName || !password) {
            setError('Vui lòng nhập đầy đủ tài khoản và mật khẩu.');
            return;
        }

        const users = getStoredUsers();
        const defaultUser = {
            name: 'Admin',
            email: 'admin@gmail.com',
            username: 'admin',
            password: '123456',
        };

        const matchedUser = [defaultUser, ...users].find((user) => {
            const names = [user.email, user.username, user.name].filter(Boolean).map((item) => item.toLowerCase());
            return names.includes(loginName) && user.password === password;
        });

        if (!matchedUser) {
            setError('Tài khoản hoặc mật khẩu chưa đúng. Bạn có thể dùng admin / 123456 để thử.');
            return;
        }

        localStorage.setItem('currentUser', JSON.stringify({
            name: matchedUser.name || matchedUser.username || matchedUser.email,
            email: matchedUser.email,
        }));
        localStorage.setItem('rememberLogin', remember.toString());
        onLogin?.();
        navigate('/');
    };

    return (
        <section className="login-screen">
            <div className="login-visual">
                <Link to="/" className="login-logo">
                    <img src="/logo.PNG" alt="Logo" />
                </Link>
                <div className="login-visual-content">
                    <span>Tech Store</span>
                    <h1>Mua sắm thiết bị công nghệ dễ dàng hơn</h1>
                    <p>Theo dõi đơn hàng, lưu sản phẩm yêu thích và nhận ưu đãi riêng cho tài khoản của bạn.</p>
                </div>
            </div>

            <div className="login-panel">
                <div className="login-card">
                    <div className="login-heading">
                        <span>Chào mừng trở lại</span>
                        <h2>Đăng nhập</h2>
                        <p>Nhập tài khoản để tiếp tục mua sắm và quản lý đơn hàng.</p>
                    </div>

                    {error && <div className="auth-message auth-message-error">{error}</div>}

                    <form onSubmit={handleSubmit} className="login-form-modern">
                        <label className="auth-field">
                            <span>Email hoặc tên đăng nhập</span>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => {
                                    setUsername(e.target.value);
                                    setError('');
                                }}
                                placeholder="Ví dụ: admin@gmail.com"
                                autoComplete="username"
                            />
                        </label>

                        <label className="auth-field">
                            <span>Mật khẩu</span>
                            <div className="password-field">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        setError('');
                                    }}
                                    placeholder="Nhập mật khẩu"
                                    autoComplete="current-password"
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? 'Ẩn' : 'Hiện'}
                                </button>
                            </div>
                        </label>

                        <div className="login-options">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={remember}
                                    onChange={(e) => setRemember(e.target.checked)}
                                />
                                Nhớ đăng nhập
                            </label>
                            <Link to="/forgot-password">Quên mật khẩu?</Link>
                        </div>

                        <button type="submit" className="auth-primary-btn">Đăng nhập</button>

                        <div className="demo-account">
                            Tài khoản thử: <b>admin</b> / <b>123456</b>
                        </div>
                    </form>

                    <div className="auth-divider"><span>hoặc</span></div>

                    <div className="social-login">
                        <button type="button">Google</button>
                        <button type="button">Facebook</button>
                    </div>

                    <p className="auth-switch">
                        Bạn chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default DangNhap;
