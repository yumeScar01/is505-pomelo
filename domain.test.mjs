import { test } from 'node:test'
import assert from 'node:assert/strict'
import { example, validate, usagePercent } from './server/domain.mjs'

test('Regla de negocio: el porcentaje de horas usadas se recalcula al registrar sesiones', () => {
  const budgetHours = 10
  const initialSessions = [
    { id: 's1', projectId: 'p1', minutes: 90, note: 'Análisis', date: '2026-12-18' },
    { id: 's2', projectId: 'p1', minutes: 30, note: 'Diseño', date: '2026-12-18' }
  ]
  assert.equal(usagePercent(budgetHours, initialSessions), 20)

  const afterNewSession = [
    ...initialSessions,
    { id: 's3', projectId: 'p1', minutes: 180, note: 'Implementación', date: '2026-12-18' }
  ]
  assert.equal(usagePercent(budgetHours, afterNewSession), 50)

  const overBudget = [
    ...afterNewSession,
    { id: 's4', projectId: 'p1', minutes: 420, note: 'Pruebas extensas', date: '2026-12-18' }
  ]
  assert.equal(usagePercent(budgetHours, overBudget), 120)
})

test('Regla de negocio: validate rechaza presupuestos, minutos, fechas o relaciones inválidas', () => {
  assert.equal(validate(example), undefined)

  const badBudget = {
    ...example,
    projects: [{ ...example.projects[0], budget: 0 }]
  }
  assert.ok(validate(badBudget))

  const badMinutes = {
    ...example,
    sessions: [{ ...example.sessions[0], minutes: 1500 }]
  }
  assert.ok(validate(badMinutes))

  const badDate = {
    ...example,
    sessions: [{ ...example.sessions[0], date: '2026-02-30' }]
  }
  assert.ok(validate(badDate))

  const orphanSession = {
    ...example,
    sessions: [{ ...example.sessions[0], projectId: 'inexistente' }]
  }
  assert.ok(validate(orphanSession))
})
