import { Button, Card, Form, Input, Alert } from 'antd';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { API_URL } from '../config';


type LoginValues = {
    email: string;
    password: string;
};

function Login() {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleLogin(values: LoginValues) {
    try {
        setLoading(true);
        setError('');

        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify(values),
        });

        const result = await response.json();

        if (!response.ok || !result.token) {
            setError(result.message || 'Login failed');
            return;
        }

        sessionStorage.setItem('token', result.token);
        sessionStorage.setItem('role', result.user.role);
        navigate('/dashboard');

            } catch {
                setError('Unable to connect to the server');
            } finally {
                setLoading(false);
            }
        }
        
    return (
        <Card title="Login" style={{ width: 400, margin: '100px auto' }}>
            <Form layout="vertical" onFinish={handleLogin}>

                <Form.Item
                    label="Email"
                    name="email"
                    rules={[
                        { required: true },
                        { type: 'email' }
                    ]}
                >
                    <Input placeholder="Enter your email" />
                </Form.Item>

                <Form.Item
                    label="Password"
                    name="password"
                    rules={[{ required: true }]}
                >
                    <Input.Password placeholder="Enter your password" />
                </Form.Item>

                {error && <Alert message={error} type="error" />}

                <Button type="primary" htmlType="submit" loading={loading} block>
                    Login
                </Button>

                <p>
                    Don't have an account? <Link to="/register">Register</Link>
                </p>

            </Form>
        </Card>
    );
}

export default Login;