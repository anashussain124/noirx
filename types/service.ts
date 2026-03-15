export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: string;
  category: string;
}

export interface ServiceCategory {
  name: string;
  services: Service[];
}
