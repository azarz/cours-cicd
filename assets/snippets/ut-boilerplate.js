{{- if strings.Contains (.Get "tags") "imports" -}}
const { FakeResponse } = require('../fake/response');
const { CreateVehicleController } = require('./create');
const { Vehicle } = require('../model/vehicle');
const { VehicleStore } = require('../store/vehicle');
const { AppError, ErrorCode } = require('../errors');

{{- end }}
{{- if strings.Contains (.Get "tags") "mocks" }}

// On définit ici un module `Mock` ie: tout chargement du module `require('../store/vehicle')`
// retournera une """fausse""" implémentation qui  n'intéragit pas avec la base de données.
jest.mock('../store/vehicle', () => ({
  VehicleStore: jest.fn().mockImplementation(() => {
    // `jest.mock` est exécuté avant les `require` du fichier : on charge donc ici le module `Vehicle`.
    const { Vehicle } = jest.requireActual('../model/vehicle');

    return {
      createVehicle: jest.fn().mockImplementation(async (req) => {
        return new Vehicle(
          12,
          req.shortcode,
          req.battery,
          req.position,
        );
      }),
    }
  })
}));

{{- end }}
{{- if strings.Contains (.Get "tags") "tests" -}}
// Describe décrit un groupe logique de tests, ayant la même logique de mise en place et de nettoyage.
describe('create vehicle controller', () => {
  let controller;
  let store;

  // Avant chaque test on réinitialise le store et le controller.
  beforeEach(() => {
    store = new VehicleStore({}); // <- instance mockée!
    controller = new CreateVehicleController(store);
  });

  test('creates a valid vehicle', async () => {
    {{- if strings.Contains (.Get "tags") "testsbody" }}
    // Given.
    const req = {
      body: {
        shortcode: 'abac',
        battery: 17,
        longitude: 45,
        latitude: 45
      },
    };

    const resp = new FakeResponse();

    // When.
    await controller.handle(req, resp);

    // Then.
    expect(resp.gotStatus).toEqual(200);

    {{- else }}
    // Given (mise en place du test).

    // When (exécution de la méthode testée).

    // Then (validation des résultats.
    {{- end }}
  });

  {{- if strings.Contains (.Get "tags") "negativetestbody" }}

  test('rejects invalid shortcode', async () => {
    // Given.
    expect.assertions(4); // Sets the amount of expected assertions, allows to catch if the function doesn't throw.

    const req = {
      body: {
        shortcode: 'abacab',
        battery: 50,
        longitude: 45,
        latitude: 45
      },
    };

    // When.
    try {
      await controller.handle(req, {});
    } catch (err) {
      // Then.
      expect(err).toBeInstanceOf(AppError);
      expect(err.code).toBe(ErrorCode.BadRequest);
      expect(err.message).toBe("Invalid create vehicle request");
      expect(err.details).toEqual({
        violations: [ "Shortcode must be only 4 characters long" ],
      });
    }
  });
  {{- end }}
});
{{- end }}
