import React from 'react';
import {render} from '@testing-library/react-native';
import {IPInfoCard} from '../src/components/IPInfoCard';
import {IPData} from '../src/types';

describe('IPInfoCard Component', () => {
  const mockIPData: IPData = {
    ip: '8.8.8.8',
    success: true,
    country: 'United States',
    city: 'Mountain View',
    region: 'California',
    latitude: 37.386,
    longitude: -122.084,
    connection: {
      isp: 'Google LLC',
      org: 'Google Public DNS',
      asn: 15169,
      domain: 'google.com',
    },
    timezone: {
      id: 'America/Los_Angeles',
      abbr: 'PST',
      is_dst: false,
      offset: -28800,
      utc: 'UTC -08:00',
      current_time: '2024-01-01T12:00:00-08:00',
    },
    flag: {
      emoji: '🇺🇸',
    },
  };

  it('renders correctly with valid IP data', () => {
    const {getByText} = render(<IPInfoCard ipData={mockIPData} />);

    expect(getByText('IP Information')).toBeTruthy();
    expect(getByText('8.8.8.8')).toBeTruthy();
    expect(getByText('Google LLC')).toBeTruthy();
    expect(getByText(/United States/)).toBeTruthy();
    expect(getByText('Mountain View')).toBeTruthy();
  });

  it('shows loading state', () => {
    const {getByText} = render(<IPInfoCard ipData={null} loading={true} />);

    expect(getByText('Loading...')).toBeTruthy();
  });

  it('returns null when no data and not loading', () => {
    const {queryByText} = render(<IPInfoCard ipData={null} loading={false} />);

    expect(queryByText('IP Information')).toBeNull();
  });

  it('shows error message for invalid IP', () => {
    const invalidIPData: IPData = {
      ip: 'invalid',
      success: false,
    };

    const {getByText} = render(<IPInfoCard ipData={invalidIPData} />);

    expect(getByText('Invalid IP address or unable to fetch data')).toBeTruthy();
  });

  it('displays all available information', () => {
    const {getByText} = render(<IPInfoCard ipData={mockIPData} />);

    expect(getByText('IP Address:')).toBeTruthy();
    expect(getByText('ISP Provider:')).toBeTruthy();
    expect(getByText('Organization:')).toBeTruthy();
    expect(getByText('Country:')).toBeTruthy();
    expect(getByText('City:')).toBeTruthy();
    expect(getByText('Region:')).toBeTruthy();
    expect(getByText('Location:')).toBeTruthy();
    expect(getByText('Timezone:')).toBeTruthy();
  });
});

