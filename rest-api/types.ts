import React from 'react';

export interface User {
  _id: string;
  name: string;
  email: string;
  age: number;
}

export enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE'
}

export interface ApiResponse {
  status: number;
  data: any;
  time: number;
  size: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}