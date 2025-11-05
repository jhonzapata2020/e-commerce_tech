-- Insert categories
INSERT INTO categories (name, slug, description, image_url) VALUES
  ('Saunas', 'saunas', 'Saunas de alta calidad para tu hogar o negocio', '/images/categories/saunas.jpg'),
  ('Turcos', 'turcos', 'Baños turcos y vapor para relajación total', '/images/categories/turcos.jpg'),
  ('Cámaras de Seguridad', 'camaras-seguridad', 'Sistemas de seguridad y vigilancia profesional', '/images/categories/camaras.jpg')
ON CONFLICT (slug) DO NOTHING;
