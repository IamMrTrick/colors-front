// Colors API Client for https://colors.mrtrick.me/
export interface ColorSuggestion {
  color: string;
  name: string;
  description: string;
}

export interface ColorSuggestionsResponse {
  success: boolean;
  data: {
    primaryColor: string;
    suggestions: ColorSuggestion[];
  };
  message?: string;
  timestamp?: string;
}

export interface ColorSystemResponse {
  success: boolean;
  data: {
    sessionId: string;
    primaryColor: string;
    secondaryColor: string;
    grayTheme: string;
    backgroundTheme: string;
    timestamp: string;
  };
  message: string;
}

export interface ExportOptions {
  prefix?: string;
  caseStyle?: 'snake_case' | 'camelCase';
  mode?: 'light' | 'dark' | 'both';
  structure?: 'sections' | 'themes';
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
  details?: string[];
  message?: string;
  timestamp?: string;
}

export class ColorsAPIClient {
  private baseURL: string;

  constructor(baseURL: string = 'https://colors.mrtrick.me') {
    this.baseURL = baseURL;
  }

  private async makeRequest(url: string, options: RequestInit = {}): Promise<Response> {
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      ...options,
    };

    try {
      console.log(`Making request to: ${url}`);
      const response = await fetch(url, defaultOptions);
      
      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`HTTP ${response.status}: ${response.statusText} - ${errorData}`);
      }
      
      return response;
    } catch (error) {
      console.error('API Request Error:', error);
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error: Unable to connect to Colors API. Please check your internet connection or try again later.');
      }
      throw error;
    }
  }

  async getSuggestions(primaryColor: string): Promise<ColorSuggestionsResponse> {
    const response = await this.makeRequest(`${this.baseURL}/api/colors/suggestions`, {
      method: 'POST',
      body: JSON.stringify({ primaryColor }),
    });

    return response.json();
  }

  async generateColorSystem(
    primaryColor: string,
    secondaryColor: string,
    grayTheme: string = 'auto',
    backgroundTheme: string = 'auto'
  ): Promise<ColorSystemResponse> {
    const response = await this.makeRequest(`${this.baseURL}/api/colors/generate`, {
      method: 'POST',
      body: JSON.stringify({
        primaryColor,
        secondaryColor,
        grayTheme,
        backgroundTheme,
      }),
    });

    return response.json();
  }

  async exportColors(
    sessionId: string,
    format: 'css' | 'scss' | 'json' | 'figma' | 'tailwind' | 'csv',
    options: ExportOptions = {}
  ): Promise<string | object> {
    const params = new URLSearchParams({
      sessionId,
      prefix: options.prefix || '--',
      caseStyle: options.caseStyle || 'snake_case',
      mode: options.mode || 'both',
      ...(format === 'json' && { structure: options.structure || 'sections' }),
    });

    const response = await this.makeRequest(`${this.baseURL}/api/colors/export/${format}?${params}`);

    return format === 'json' ? response.json() : response.text();
  }

  async getFormats(): Promise<ApiResponse<{ formats: any[]; totalFormats: number }>> {
    const response = await this.makeRequest(`${this.baseURL}/api/colors/formats`);
    return response.json();
  }

  async getThemes(): Promise<ApiResponse<{ grayThemes: any[]; backgroundThemes: any[] }>> {
    const response = await this.makeRequest(`${this.baseURL}/api/colors/themes`);
    return response.json();
  }

  async getSessionData(sessionId: string): Promise<any> {
    const response = await this.makeRequest(`${this.baseURL}/api/colors/session/${sessionId}`);
    return response.json();
  }

  // Test API connection
  async testConnection(): Promise<boolean> {
    try {
      const response = await this.makeRequest(`${this.baseURL}/health`);
      const result = await response.json();
      return result.status === 'OK';
    } catch {
      return false;
    }
  }

  // Get API information
  async getApiInfo(): Promise<any> {
    const response = await this.makeRequest(`${this.baseURL}/api`);
    return response.json();
  }
}

export const colorsAPI = new ColorsAPIClient();