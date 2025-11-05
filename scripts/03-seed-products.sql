-- Insert sample products for Saunas
INSERT INTO products (name, slug, description, price, category_id, images, specifications, stock, featured) 
SELECT 
  'Sauna Finlandesa Premium 4 Personas',
  'sauna-finlandesa-premium-4',
  'Sauna finlandesa de madera de cedro con capacidad para 4 personas. Incluye calentador eléctrico de piedras, sistema de ventilación y panel de control digital.',
  8500000,
  (SELECT id FROM categories WHERE slug = 'saunas'),
  ARRAY['/placeholder.svg?height=600&width=800', '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=600&width=800'],
  '{"dimensiones": "2m x 2m x 2m", "material": "Cedro canadiense", "potencia": "6kW", "temperatura_max": "90°C", "capacidad": "4 personas", "voltaje": "220V"}'::jsonb,
  5,
  true
WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = 'sauna-finlandesa-premium-4');

INSERT INTO products (name, slug, description, price, category_id, images, specifications, stock, featured)
SELECT
  'Sauna Infrarroja 2 Personas',
  'sauna-infrarroja-2',
  'Sauna de infrarrojos con tecnología de carbono. Ideal para espacios reducidos. Calentamiento rápido y bajo consumo energético.',
  5200000,
  (SELECT id FROM categories WHERE slug = 'saunas'),
  ARRAY['/placeholder.svg?height=600&width=800', '/placeholder.svg?height=600&width=800'],
  '{"dimensiones": "1.5m x 1.2m x 1.9m", "material": "Hemlock canadiense", "potencia": "1.8kW", "temperatura_max": "65°C", "capacidad": "2 personas", "voltaje": "110V"}'::jsonb,
  8,
  true
WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = 'sauna-infrarroja-2');

-- Insert sample products for Turcos
INSERT INTO products (name, slug, description, price, category_id, images, specifications, stock, featured)
SELECT
  'Baño Turco Residencial 6 Personas',
  'bano-turco-residencial-6',
  'Sistema completo de baño turco con generador de vapor, controles digitales y aromaterapia. Revestimiento en cerámica de alta calidad.',
  12500000,
  (SELECT id FROM categories WHERE slug = 'turcos'),
  ARRAY['/placeholder.svg?height=600&width=800', '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=600&width=800'],
  '{"dimensiones": "3m x 2.5m x 2.2m", "generador": "12kW", "capacidad": "6 personas", "tiempo_calentamiento": "15 minutos", "voltaje": "220V", "incluye": "Aromaterapia, cromoterapia, asientos ergonómicos"}'::jsonb,
  3,
  true
WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = 'bano-turco-residencial-6');

INSERT INTO products (name, slug, description, price, category_id, images, specifications, stock, featured)
SELECT
  'Generador de Vapor Compacto',
  'generador-vapor-compacto',
  'Generador de vapor profesional para baños turcos pequeños. Fácil instalación y mantenimiento.',
  3800000,
  (SELECT id FROM categories WHERE slug = 'turcos'),
  ARRAY['/placeholder.svg?height=600&width=800', '/placeholder.svg?height=600&width=800'],
  '{"potencia": "6kW", "capacidad": "3-4 personas", "tiempo_calentamiento": "10 minutos", "voltaje": "220V", "dimensiones": "40cm x 30cm x 25cm"}'::jsonb,
  10,
  false
WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = 'generador-vapor-compacto');

-- Insert sample products for Cámaras de Seguridad
INSERT INTO products (name, slug, description, price, category_id, images, specifications, stock, featured)
SELECT
  'Kit 8 Cámaras 4K con DVR',
  'kit-8-camaras-4k-dvr',
  'Sistema completo de videovigilancia con 8 cámaras 4K, DVR de 16 canales, disco duro 2TB y cables. Visión nocturna hasta 30 metros.',
  4200000,
  (SELECT id FROM categories WHERE slug = 'camaras-seguridad'),
  ARRAY['/placeholder.svg?height=600&width=800', '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=600&width=800'],
  '{"resolucion": "4K (8MP)", "camaras": "8 unidades", "dvr": "16 canales", "almacenamiento": "2TB HDD", "vision_nocturna": "30m", "app_movil": "iOS y Android", "garantia": "2 años"}'::jsonb,
  12,
  true
WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = 'kit-8-camaras-4k-dvr');

INSERT INTO products (name, slug, description, price, category_id, images, specifications, stock, featured)
SELECT
  'Cámara IP WiFi PTZ',
  'camara-ip-wifi-ptz',
  'Cámara IP con movimiento PTZ (Pan-Tilt-Zoom), conexión WiFi, visión nocturna y detección de movimiento con alertas.',
  850000,
  (SELECT id FROM categories WHERE slug = 'camaras-seguridad'),
  ARRAY['/placeholder.svg?height=600&width=800', '/placeholder.svg?height=600&width=800'],
  '{"resolucion": "1080P Full HD", "zoom": "4x óptico", "rotacion": "355° horizontal, 90° vertical", "conectividad": "WiFi 2.4GHz", "almacenamiento": "MicroSD hasta 128GB", "audio": "Bidireccional"}'::jsonb,
  20,
  false
WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = 'camara-ip-wifi-ptz');
