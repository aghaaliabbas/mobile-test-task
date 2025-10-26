import {MarketData} from '../types';

export class WebSocketService {
  private ws: WebSocket | null = null;
  private url: string;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 3000;
  private onMessageCallback: ((data: MarketData) => void) | null = null;
  private onErrorCallback: ((error: Event) => void) | null = null;

  constructor(url: string) {
    this.url = url;
  }

  connect() {
    try {
      this.ws = new WebSocket(this.url);

      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.reconnectAttempts = 0;
        // Subscribe to BTCUSDT aggregate trade stream
        if (this.ws) {
          this.ws.send(
            JSON.stringify({
              method: 'SUBSCRIBE',
              params: ['btcusdt@aggTrade'],
              id: 1,
            }),
          );
        }
      };

      this.ws.onmessage = event => {
        try {
          const data = JSON.parse(event.data);
          // Check if it's a trade message
          if (data.e === 'aggTrade') {
            const marketData: MarketData = {
              symbol: data.s,
              price: data.p,
              quantity: data.q,
              timestamp: data.T,
              isBuyerMaker: data.m,
            };
            if (this.onMessageCallback) {
              this.onMessageCallback(marketData);
            }
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      this.ws.onerror = error => {
        console.error('WebSocket error:', error);
        if (this.onErrorCallback) {
          this.onErrorCallback(error);
        }
      };

      this.ws.onclose = () => {
        console.log('WebSocket disconnected');
        this.attemptReconnect();
      };
    } catch (error) {
      console.error('Error connecting to WebSocket:', error);
    }
  }

  private attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(
        `Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`,
      );
      setTimeout(() => this.connect(), this.reconnectDelay);
    }
  }

  onMessage(callback: (data: MarketData) => void) {
    this.onMessageCallback = callback;
  }

  onError(callback: (error: Event) => void) {
    this.onErrorCallback = callback;
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
}


