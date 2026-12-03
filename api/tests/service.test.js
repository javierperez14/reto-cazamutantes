import { describe, expect, it } from 'vitest';
import { MAX_BENEFICIARIOS, validateAfiliado, ValidationError } from '../src/afiliados-service.js';

/// Modelo A
const valido = {nombre: 'Ana', empresa: 'Colsubsidio', beneficiarios: 3 };/// Se hace la implementación de AAA 
it('should accept 0 beneficiarios', () => {
    /// Arrage
    const datos = {... valido, beneficiarios: 0};
    /// Act
    const resultado = validateAfiliado(datos);
    /// Assert
    expect(resultado.beneficiarios).toBe(0);
});

/// Modelo B
it('should reject -1 beneficiarios', () => {
    const datos = {... valido, beneficiarios: -1};

    expect(() =>validateAfiliado(datos)).toThrow(ValidationError);

});

/// Modelo 3
it('should accept 10 beneficiarios', () => {
    const datos = {...valido, beneficiarios: 10};
    const resultado = validateAfiliado(datos);
    expect(resultado.beneficiarios).toBe(10);

});

/// Modelo 4 
it('should reject 11 beneficiarios', () => {
    const datos = {...valido, beneficiarios: 11};

    expect(() =>validateAfiliado(datos)).toThrow(ValidationError);

});

/// Modelo 5 
it('should reject 1.5 beneficiarios', () => {
    const datos = {...valido, beneficiarios: 1.5};

    expect(() =>validateAfiliado(datos)).toThrow(ValidationError);

});

/// Modelo 6
it('should reject an empty nombre', () => {
    const datos = {...valido, nombre: ''};

    expect(() =>validateAfiliado(datos)).toThrow(ValidationError);

});

/// Modelo 7
it('should reject a nombre with only spaces', () => {
    const datos = {...valido, nombre: '     '};

    expect(() =>validateAfiliado(datos)).toThrow(ValidationError);

});

/// Modelo 8
it('should reject an empty empresa', () => {
    const datos = {...valido, empresa: ''};

    expect(() =>validateAfiliado(datos)).toThrow(ValidationError);

});


/// Modelo 9
it('should reject an empresa with only spaces', () => {
    const datos = {...valido, empresa: '     '};

    expect(() =>validateAfiliado(datos)).toThrow(ValidationError);

});

/// Modelo 10
it('should trim spaces around nombre', () => {
    /// Arrage
    const datos = {... valido, nombre: '   Ana  ' };
    /// Act
    const resultado = validateAfiliado(datos);
    /// Assert
    expect(resultado.nombre).toBe('Ana');
});

/// Modelo 11
it('should trim spaces around empresa', () => {
    /// Arrage
    const datos = {... valido, empresa: '   Consubsidio   ' };
    /// Act
    const resultado = validateAfiliado(datos);
    /// Assert
    expect(resultado.empresa).toBe('Consubsidio');
});