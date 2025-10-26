import React from 'react';
import {render} from '@testing-library/react-native';
import {MarketDataCard} from '../src/components/MarketDataCard';
import {MarketData} from '../src/types';

describe('MarketDataCard Component', () => {
  const mockMarketData: MarketData = {
    symbol: 'BTCUSDT',
    price: '50000.00',
    quantity: '0.5',
    timestamp: 1704110400000,
    isBuyerMaker: false,
  };

  it('shows connecting message when not connected', () => {
    const {getByText} = render(
      <MarketDataCard data={null} connected={false} />,
    );

    expect(getByText('Connecting to market data...')).toBeTruthy();
  });

  it('shows waiting message when connected but no data', () => {
    const {getByText} = render(
      <MarketDataCard data={null} connected={true} />,
    );

    expect(getByText('Waiting for data...')).toBeTruthy();
  });

  it('renders market data correctly', () => {
    const {getByText} = render(
      <MarketDataCard data={mockMarketData} connected={true} />,
    );

    expect(getByText('BTCUSDT')).toBeTruthy();
    expect(getByText('BUY')).toBeTruthy();
    expect(getByText('Current Price')).toBeTruthy();
  });

  it('displays buy badge for buyer trades', () => {
    const buyMarketData = {...mockMarketData, isBuyerMaker: false};
    const {getByText} = render(
      <MarketDataCard data={buyMarketData} connected={true} />,
    );

    expect(getByText('BUY')).toBeTruthy();
  });

  it('displays sell badge for seller trades', () => {
    const sellMarketData = {...mockMarketData, isBuyerMaker: true};
    const {getByText} = render(
      <MarketDataCard data={sellMarketData} connected={true} />,
    );

    expect(getByText('SELL')).toBeTruthy();
  });

  it('displays all trade information', () => {
    const {getByText} = render(
      <MarketDataCard data={mockMarketData} connected={true} />,
    );

    expect(getByText('Quantity')).toBeTruthy();
    expect(getByText('Total Value')).toBeTruthy();
    expect(getByText('Last Updated:')).toBeTruthy();
  });
});


