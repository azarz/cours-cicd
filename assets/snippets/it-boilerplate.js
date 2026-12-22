{{- $tags := .Get "tags" }}
{{- if not (strings.Contains $tags "postonly") -}}
const { PostgreSqlContainer } = require('@testcontainers/postgresql');
const request = require('supertest');

const { connectDb, createSchema, dropSchema } = require('./database');
const { setupApp } = require('./app');

const postgisImage = 'postgis/postgis:16-3.4-alpine';

jest.setTimeout(30 * 1000);

describe('vehicle server', () => {
  let app;
  let dbConn;
  let container;

  // Avant d'exécuter la suite de tests.
  beforeAll(async () => {
    // On démare le container de base de données.
    container = await new PostgreSqlContainer(postgisImage)
      .start();

    // On établit la connection avec le dit serveur.
    dbConn = await connectDb({
      host: container.getHost(),
      port: container.getPort(),
      database: container.getDatabase(),
      user: container.getUsername(),
      password: container.getPassword(),
    });

    // On crée une instance de notre application!
    app = setupApp(dbConn);
  });

  // Après tous les tests.
  afterAll(async () => {
    // On se déconnecte du serveur de base de données.
    await dbConn.end();
    // On arrête le serveur de base de données.
    await container.stop();
  });

  // Avant chaque test...
  beforeEach(async () => {
    // On crée le schema en base de données.
    await createSchema(dbConn);
  });

  // Après chaque test...
  afterEach(async () => {
    // On détruit le schema en base de données.
    await dropSchema(dbConn);
  });

  test('GET /vehicles', async () => {
    {{- if strings.Contains (.Get "tags") "testgetbody" }}
    // Given.
    await dbConn.query(
      `INSERT INTO vehicle_server.vehicles (shortcode, battery, position) VALUES
        ('abcd', 94, ST_GeomFromText('POINT(-71.060316 48.432044)')),
        ('cdef', 20, ST_GeomFromText('POINT(-70.060316 49.432044)')),
        ('ghij', 59, ST_GeomFromText('POINT(-74.060316 49.432044)'));
      `
    );

    // When: on cherche les 2 véhicules les plus proches du point (longitude -74, latitude 49).
    const response = await request(app).get('/vehicles?latitude=49&longitude=-74&limit=2');

    // Then.
    expect(response.statusCode).toBe(200);
    // L'ordre prouve que la recherche par proximité fonctionne.
    expect(response.body.vehicles.map((v) => v.shortcode)).toEqual(['ghij', 'abcd']);
    // Les positions prouvent que la lecture depuis la base fonctionne.
    expect(response.body.vehicles.map((v) => v.position)).toEqual([
      {longitude: -74.060316, latitude: 49.432044},
      {longitude: -71.060316, latitude: 48.432044},
    ]);
    {{- else }}
    // Given (mise en place du test).

    // When (appel HTTP).

    // Then (validation des résultats).

    {{- end }}
  });
{{- end }}
{{- if strings.Contains $tags "testpostbody" }}

  test('POST /vehicles', async () => {
    // Given.
    const payload = {
      shortcode: 'abcd',
      battery: 42,
      latitude: 48.86,
      longitude: 2.34,
    };

    // When.
    const response = await request(app).post('/vehicles').send(payload);

    // Then (la réponse HTTP).
    expect(response.statusCode).toBe(200);
    expect(response.body.vehicle).toEqual({
      id: expect.any(Number),
      shortcode: 'abcd',
      battery: 42,
      position: { longitude: 2.34, latitude: 48.86 },
    });

    // Then (l'effet de bord: ce qui est réellement stocké en base).
    const result = await dbConn.query(
      `SELECT shortcode, battery, ST_X(position) AS longitude, ST_Y(position) AS latitude
       FROM vehicle_server.vehicles;`
    );
    expect(result.rows).toEqual([
      { shortcode: 'abcd', battery: 42, longitude: 2.34, latitude: 48.86 },
    ]);
  });
{{- end }}
{{- if not (strings.Contains $tags "postonly") }}
})
{{- end }}
