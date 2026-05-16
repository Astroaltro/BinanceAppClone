import React, { useState, useEffect } from 'react';
import { Layout, Typography, Button, List, Avatar, Space, ConfigProvider, theme, Modal, Input, message, Form, Divider, Statistic } from 'antd';
import { 
  SearchOutlined, ScanOutlined, CustomerServiceOutlined, BarChartOutlined,
  AppstoreOutlined, SwapOutlined, CompassOutlined, WalletOutlined, EyeOutlined
} from '@ant-design/icons';
import { io } from 'socket.io-client';
import './App.css';

const { Content, Footer } = Layout;
const { Text, Title } = Typography;

const App: React.FC = () => {
  // --- APP STATE ---
  const [currentTab, setCurrentTab] = useState('Markets'); // Controls current view
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [balance, setBalance] = useState(0);
  const [btcOwned, setBtcOwned] = useState(0);

  // --- MODAL STATES ---
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(true);
  const [isLoginView, setIsLoginView] = useState(true);
  const [isFundsModalOpen, setIsFundsModalOpen] = useState(false);
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  
  // --- FORM STATES ---
  const [fundAmount, setFundAmount] = useState('');
  const [tradeAmount, setTradeAmount] = useState('');
  const btcPrice = 9700040; // Fixed price for demo logic

  useEffect(() => {
    const socket = io('http://localhost:5000');
    return () => { socket.disconnect(); };
  }, []);

  // --- API HANDLERS ---
  const handleAuth = async (values: any) => {
    const endpoint = isLoginView ? 'login' : 'register';
    try {
      const res = await fetch(`http://localhost:5000/api/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();

      if (res.ok) {
        if (isLoginView) {
          setIsLoggedIn(true);
          setUserEmail(values.email);
          setBalance(data.balance || 0);
          setIsAuthModalOpen(false);
          message.success('Welcome back!');
        } else {
          message.success('Registered! Please login.');
          setIsLoginView(true);
        }
      } else {
        message.error(data.message);
      }
    } catch (err) {
      message.error('Backend not running');
    }
  };

  const handleAddFunds = async () => {
    const res = await fetch('http://localhost:5000/api/add-funds', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: userEmail, amount: fundAmount }),
    });
    const data = await res.json();
    if (res.ok) {
      setBalance(data.newBalance);
      setIsFundsModalOpen(false);
      message.success(`Deposited ৳${fundAmount}`);
    }
  };

  const handleTrade = async () => {
    const cost = parseFloat(tradeAmount) * btcPrice;
    if (balance < cost) return message.error("Insufficient Funds!");

    const res = await fetch('http://localhost:5000/api/trade', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: userEmail, type: 'BUY', amount: tradeAmount, price: btcPrice }),
    });
    
    if (res.ok) {
      const data = await res.json();
      setBalance(data.balance);
      setBtcOwned(prev => prev + parseFloat(tradeAmount));
      setIsTradeModalOpen(false);
      message.success(`Bought ${tradeAmount} BTC!`);
    }
  };

  // --- RENDER HELPERS ---
  const renderContent = () => {
    switch (currentTab) {
      case 'Markets':
        return (
          <List
            dataSource={[
              { name: 'Bitcoin', symbol: 'BTC', price: '৳9,700,040', change: '-1.76%', color: '#F7931A' },
              { name: 'Ethereum', symbol: 'ETH', price: '৳273,295', change: '-0.88%', color: '#627EEA' },
              { name: 'BNB', symbol: 'BNB', price: '৳81,605', change: '-1.68%', color: '#F3BA2F' },
            ]}
            renderItem={item => (
              <List.Item className="market-list-item">
                <List.Item.Meta
                  avatar={<Avatar style={{ backgroundColor: item.color }}>{item.symbol[0]}</Avatar>}
                  title={<Text className="coin-title">{item.name}</Text>}
                  description={<Text className="coin-sub">{item.symbol}</Text>}
                />
                <div className="price-col">
                  <Text className="percent-change">{item.change}</Text>
                  <Text className="fiat-price">{item.price}</Text>
                </div>
              </List.Item>
            )}
          />
        );
      case 'Portfolio':
        return (
          <div style={{ padding: '20px 0' }}>
            <Statistic title={<Text style={{color: '#848E9C'}}>Assets</Text>} value={btcOwned} precision={6} suffix="BTC" valueStyle={{color: '#EAECEF'}} />
            <Divider style={{borderColor: '#2B3139'}} />
            <Text style={{color: '#848E9C'}}>History empty</Text>
          </div>
        );
      default:
        return <div style={{ textAlign: 'center', padding: '40px', color: '#848E9C' }}>{currentTab} Screen Coming Soon</div>;
    }
  };

  return (
    <ConfigProvider theme={{ algorithm: theme.darkAlgorithm, token: { colorPrimary: '#FCD535', colorBgBase: '#181A20' } }}>
      <div className="binance-container">
        <Layout className="binance-layout">
          
          <Content className="binance-content">
            {/* Header */}
            <div className="app-header">
              <div className="binance-logo"><div className="logo-diamond"></div></div>
              <Space size="large" style={{ color: '#848E9C', fontSize: '20px' }}>
                <SearchOutlined /> <ScanOutlined /> <CustomerServiceOutlined />
              </Space>
            </div>

            {/* Balance Card */}
            <div className="balance-section">
              <Text className="balance-label">Total Balance</Text>
              <div className="balance-row">
                <Title level={2} className="balance-amount">৳{balance.toLocaleString()}</Title>
                <Button type="primary" className="add-funds-btn" onClick={() => setIsFundsModalOpen(true)}>Deposit</Button>
              </div>
            </div>

            {/* Dynamic View */}
            <div className="view-container">
               <Title level={4} style={{ color: '#EAECEF', marginBottom: 20 }}>{currentTab}</Title>
               {renderContent()}
            </div>
          </Content>

          {/* --- MODALS --- */}
          <Modal title={isLoginView ? "Login" : "Register"} open={isAuthModalOpen} footer={null} closable={false}>
            <Form onFinish={handleAuth} layout="vertical">
              <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}><Input placeholder="Email" /></Form.Item>
              <Form.Item name="password" label="Password" rules={[{ required: true }]}><Input.Password placeholder="Password" /></Form.Item>
              <Button type="primary" htmlType="submit" block size="large">{isLoginView ? "Login" : "Register"}</Button>
              <Button type="link" block onClick={() => setIsLoginView(!isLoginView)} style={{ color: '#FCD535', marginTop: 10 }}>
                {isLoginView ? "Create account" : "Back to Login"}
              </Button>
            </Form>
          </Modal>

          <Modal title="Trade Bitcoin" open={isTradeModalOpen} onOk={handleTrade} onCancel={() => setIsTradeModalOpen(false)} okText="Buy BTC">
            <div className="trade-modal-content">
              <Text style={{color: '#848E9C'}}>Current Price: ৳{btcPrice.toLocaleString()}</Text>
              <div className="trade-input-group">
                <Text>Amount to Buy (BTC):</Text>
                <Input placeholder="0.00" value={tradeAmount} onChange={e => setTradeAmount(e.target.value)} type="number" style={{marginTop: 8}} />
              </div>
              <Text type="secondary">Total Cost: ৳{(parseFloat(tradeAmount || '0') * btcPrice).toLocaleString()}</Text>
            </div>
          </Modal>

          <Modal title="Add Funds" open={isFundsModalOpen} onOk={handleAddFunds} onCancel={() => setIsFundsModalOpen(false)}>
             <Input prefix="৳" placeholder="Amount" value={fundAmount} onChange={e => setFundAmount(e.target.value)} type="number" />
          </Modal>

          {/* --- NAVIGATION --- */}
          <Footer className="bottom-nav">
            <div className={`nav-item ${currentTab === 'Markets' ? 'active' : ''}`} onClick={() => setCurrentTab('Markets')}>
              <BarChartOutlined /><Text className="nav-text">Markets</Text>
            </div>
            <div className={`nav-item ${currentTab === 'Square' ? 'active' : ''}`} onClick={() => setCurrentTab('Square')}>
              <AppstoreOutlined /><Text className="nav-text">Square</Text>
            </div>
            
            <div className="trade-btn-container" onClick={() => setIsTradeModalOpen(true)}>
              <div className="trade-hexagon"><SwapOutlined style={{ fontSize: '24px', color: '#181A20' }} /></div>
              <Text className="nav-text" style={{marginTop: '28px'}}>Trade</Text>
            </div>

            <div className={`nav-item ${currentTab === 'Discover' ? 'active' : ''}`} onClick={() => setCurrentTab('Discover')}>
              <CompassOutlined /><Text className="nav-text">Discover</Text>
            </div>
            <div className={`nav-item ${currentTab === 'Portfolio' ? 'active' : ''}`} onClick={() => setCurrentTab('Portfolio')}>
              <WalletOutlined /><Text className="nav-text">Portfolio</Text>
            </div>
          </Footer>

        </Layout>
      </div>
    </ConfigProvider>
  );
};

export default App;