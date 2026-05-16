import React from 'react';
import { Layout, Typography, Button, List, Avatar, Space, ConfigProvider, theme } from 'antd';
import { 
  SearchOutlined, 
  ScanOutlined, 
  CustomerServiceOutlined,
  BarChartOutlined,
  AppstoreOutlined,
  SwapOutlined,
  CompassOutlined,
  WalletOutlined,
  EyeOutlined
} from '@ant-design/icons';

const { Content, Footer } = Layout;
const { Text, Title } = Typography;

// Mock Data from screenshot
const cryptoData = [
  { id: '1', name: 'BNB', symbol: 'BNB', price: '৳81,605.21', change: '-1.68%', color: '#F3BA2F' },
  { id: '2', name: 'Bitcoin', symbol: 'BTC', price: '৳9,700,040.51', change: '-1.76%', color: '#F7931A' },
  { id: '3', name: 'Ethereum', symbol: 'ETH', price: '৳273,295.84', change: '-0.88%', color: '#627EEA' },
  { id: '4', name: 'Adventure Gold', symbol: 'AGLD', price: '৳29.71', change: '-6.20%', color: '#000000' },
  { id: '5', name: 'Scroll', symbol: 'SCR', price: '৳5.84', change: '-5.80%', color: '#FFECCC' },
  { id: '6', name: 'NEAR Protocol', symbol: 'NEAR', price: '৳187.34', change: '-1.42%', color: '#000000' },
  { id: '7', name: 'Audius', symbol: 'AUDIO', price: '৳2.50', change: '-1.97%', color: '#7E1BCC' },
];

const App: React.FC = () => {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#FCD535',
          colorBgBase: '#181A20',
        },
      }}
    >
      <div style={styles.container}>
        <Layout style={styles.layout}>
          {/* --- TOP HEADER --- */}
          <Content style={styles.content}>
            <div style={styles.header}>
              <div style={styles.binanceLogo}>
                <div style={styles.logoDiamond}></div>
              </div>
              <Space size="large" style={{ color: '#848E9C', fontSize: '20px' }}>
                <SearchOutlined />
                <ScanOutlined />
                <CustomerServiceOutlined />
              </Space>
            </div>

            {/* --- BALANCE AREA --- */}
            <div style={styles.balanceSection}>
              <Space align="center" size={4}>
                <Text style={styles.subText}>Est. Total Value</Text>
                <EyeOutlined style={{ color: '#848E9C', fontSize: '12px' }} />
              </Space>
              <div style={styles.balanceRow}>
                <Title level={2} style={styles.balanceAmount}>৳1,280.2</Title>
                <Button type="primary" style={styles.addFundsBtn}>Add Funds</Button>
              </div>
            </div>

            {/* --- PROMO BANNER --- */}
            <div style={styles.promoBanner}>
              <Text style={{ color: '#848E9C', fontSize: '11px', display: 'block' }}>Pizza Day Is Better Together</Text>
              <div style={styles.promoContent}>
                <Text style={{ color: '#EAECEF', fontSize: '15px', fontWeight: 600, flex: 1 }}>
                  Team up to convert BTC & earn from $1M
                </Text>
                <div style={styles.promoBadge}>
                  <div style={styles.badgeIcon}></div>
                </div>
              </div>
            </div>

            {/* --- MARKET LIST --- */}
            <div style={styles.marketSection}>
              <Space size="large" style={{ marginBottom: '16px' }}>
                <Text style={{ color: '#848E9C', fontSize: '18px', fontWeight: 500 }}>Watchlist</Text>
                <Text style={{ color: '#EAECEF', fontSize: '18px', fontWeight: 600 }}>Coin</Text>
              </Space>

              <div style={styles.listHeader}>
                <Text style={{ color: '#EAECEF', fontWeight: 500 }}>Hot</Text>
                <Text style={styles.columnLabel}>Market Cap</Text>
                <Text style={styles.columnLabel}>Price ↕</Text>
                <Text style={styles.columnLabel}>24H Change ↕</Text>
              </div>

              <List
                itemLayout="horizontal"
                dataSource={cryptoData}
                split={false}
                renderItem={(item) => (
                  <List.Item style={styles.listItem}>
                    <List.Item.Meta
                      avatar={
                        <Avatar 
                          size="large"
                          style={{ backgroundColor: item.color, border: '1px solid #2B3139' }}
                        >
                          {item.symbol[0]}
                        </Avatar>
                      }
                      title={<Text style={styles.coinTitle}>{item.name}</Text>}
                      description={<Text style={styles.coinSub}>{item.symbol}</Text>}
                    />
                    <div style={styles.priceCol}>
                      <Text style={styles.percentChange}>{item.change}</Text>
                      <Text style={styles.fiatPrice}>{item.price}</Text>
                    </div>
                  </List.Item>
                )}
              />
            </div>
          </Content>

          {/* --- BOTTOM NAV --- */}
          <Footer style={styles.navBar}>
            <div style={styles.navBtn}>
              <BarChartOutlined style={styles.activeIcon} />
              <Text style={styles.activeText}>Markets</Text>
            </div>
            <div style={styles.navBtn}>
              <AppstoreOutlined style={styles.inactiveIcon} />
              <Text style={styles.inactiveText}>Square</Text>
            </div>
            
            <div style={styles.tradeBtnContainer}>
              <div style={styles.tradeHexagon}>
                <SwapOutlined style={{ fontSize: '24px', color: '#181A20' }} />
              </div>
              <Text style={{...styles.inactiveText, marginTop: '28px'}}>Trade</Text>
            </div>

            <div style={styles.navBtn}>
              <CompassOutlined style={styles.inactiveIcon} />
              <Text style={styles.inactiveText}>Discover</Text>
            </div>
            <div style={styles.navBtn}>
              <WalletOutlined style={styles.inactiveIcon} />
              <Text style={styles.inactiveText}>Portfolio</Text>
            </div>
          </Footer>
        </Layout>
      </div>
    </ConfigProvider>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: '#000',
    minHeight: '100vh',
  },
  layout: {
    width: '100%',
    maxWidth: '430px',
    backgroundColor: '#181A20',
    position: 'relative',
  },
  content: {
    padding: '12px 16px',
    paddingBottom: '100px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  binanceLogo: {
    width: '30px',
    height: '30px',
    backgroundColor: '#FCD535',
    borderRadius: '6px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoDiamond: {
    width: '12px',
    height: '12px',
    backgroundColor: '#181A20',
    transform: 'rotate(45deg)',
  },
  balanceSection: {
    marginBottom: '20px',
  },
  subText: {
    color: '#848E9C',
    fontSize: '13px',
  },
  balanceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceAmount: {
    color: '#EAECEF',
    margin: 0,
    fontSize: '32px',
    fontWeight: 'bold',
  },
  addFundsBtn: {
    backgroundColor: '#FCD535',
    borderColor: '#FCD535',
    color: '#181A20',
    borderRadius: '8px',
    fontWeight: 600,
  },
  promoBanner: {
    backgroundColor: '#2B3139',
    borderRadius: '12px',
    padding: '12px',
    marginBottom: '24px',
  },
  promoContent: {
    display: 'flex',
    alignItems: 'center',
    marginTop: '4px',
  },
  promoBadge: {
    width: '36px',
    height: '36px',
    backgroundColor: '#181A20',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    border: '1px solid #474D57'
  },
  badgeIcon: {
    width: '16px',
    height: '16px',
    border: '2px solid #FCD535',
    borderRadius: '50%'
  },
  marketSection: {
    marginTop: '10px',
  },
  listHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    paddingBottom: '12px',
  },
  columnLabel: {
    color: '#848E9C',
    fontSize: '12px',
  },
  listItem: {
    padding: '14px 0',
  },
  coinTitle: {
    color: '#EAECEF',
    fontSize: '16px',
    fontWeight: 600,
  },
  coinSub: {
    color: '#848E9C',
    fontSize: '12px',
  },
  priceCol: {
    textAlign: 'right',
  },
  percentChange: {
    color: '#F6465D',
    fontSize: '16px',
    fontWeight: 500,
    display: 'block',
  },
  fiatPrice: {
    color: '#848E9C',
    fontSize: '12px',
  },
  navBar: {
    position: 'fixed',
    bottom: 0,
    width: '100%',
    maxWidth: '430px',
    backgroundColor: '#181A20',
    borderTop: '1px solid #2B3139',
    display: 'flex',
    justifyContent: 'space-around',
    padding: '8px 0 24px 0',
    zIndex: 100,
  },
  navBtn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
  },
  activeIcon: { color: '#EAECEF', fontSize: '20px' },
  activeText: { color: '#EAECEF', fontSize: '10px', marginTop: '4px' },
  inactiveIcon: { color: '#848E9C', fontSize: '20px' },
  inactiveText: { color: '#848E9C', fontSize: '10px', marginTop: '4px' },
  tradeBtnContainer: {
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    flex: 1,
  },
  tradeHexagon: {
    position: 'absolute',
    top: '-20px',
    width: '46px',
    height: '46px',
    backgroundColor: '#EAECEF',
    transform: 'rotate(45deg)',
    borderRadius: '10px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  }
};

export default App;