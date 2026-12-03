import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import recolher
from qualidade_anuncios import is_climbing_only


class EscaladaCatalogoTest(unittest.TestCase):
    def setUp(self):
        day = recolher.TODAY.isoformat()
        self.climb = recolher.new_event(
            'CAAL', 'https://clubearlivre.org/produto/uma-outra-saida/',
            'Saída ao vale', recolher.TODAY,
            description='Um fim de semana prolongado de escalada em Espanha.',
        )
        self.el_chorro = {
            'id': 'web-a1da5a28940a67a',
            'title': 'El Chorro — GDAE',
            'date': day,
            'url': 'https://www.clubearlivre.org/produto/el-chorro-gdae/',
        }
        self.walk = recolher.new_event(
            'CAAL', 'https://clubearlivre.org/produto/uma-caminhada/',
            'Caminhada junto ao rio', recolher.TODAY,
            description='O trilho passa junto a uma parede de escalada.',
        )

    def test_activity_evidence_and_known_announcement(self):
        self.assertTrue(is_climbing_only(self.el_chorro))
        self.assertTrue(is_climbing_only({'title': 'Escalada desportiva na serra'}))
        self.assertFalse(recolher.valid_new_event(self.climb))

    def test_walking_and_mixed_programmes_are_kept(self):
        self.assertTrue(recolher.valid_new_event(self.walk))
        self.assertFalse(is_climbing_only({
            'title': 'Fim de semana de escalada',
            'description': 'O programa inclui também uma caminhada guiada.',
        }))
        self.assertFalse(is_climbing_only({
            'title': 'As falésias de Escalada',
            'description': 'O percurso passa junto a uma parede de escalada.',
        }))
        self.assertFalse(is_climbing_only({'title': 'Travessia do Montemuro'}))

    def test_refresh_filters_new_results_and_cached_event(self):
        source = {'organizer': 'CAAL', 'url': 'https://clubearlivre.org/'}
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / 'eventos.json'
            out.write_text(json.dumps({'events': [self.el_chorro, self.walk]}))
            with patch.object(recolher, 'OUT', out), \
                 patch.object(recolher, 'SOURCES', [source]), \
                 patch.object(recolher, 'collect_source', return_value=[self.climb, self.walk]):
                self.assertEqual(recolher.main(), 0)
            events = json.loads(out.read_text())['events']
            self.assertEqual([event['id'] for event in events], [self.walk['id']])


if __name__ == '__main__':
    unittest.main()
