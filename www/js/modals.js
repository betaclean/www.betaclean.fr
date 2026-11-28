angular.module('betaclean', [])
    .controller('betaclean', ['$scope', function($scope) {

      $scope.modals = [
          [
            {
              name: "plomberie",
              title: "Plomberie",
              icon: "tap",
              text: "Recherche et réparation de fuite, installation de salle de bain, …"
            },
            {
              name: "electricite",
              title: "Électricité",
              icon: "outlet",
              text: "Recherche et résolution de pannes, mise aux normes d’installations électriques, …"
            },
            {
              name: "maconnerie",
              title: "Maçonnerie",
              icon: "wall",
              text: "Reprise de fissures, création d’une nouvelle cloison, …"
            }
          ],
          [
            {
              name: "carpentry",
              title: "Menuiserie",
              icon: "window",
              text: "Remplacement et réparation de portes, portes d'entrée et fenêtres, …"
            },
            {
              name: "decoration",
              title: "Déco intérieure",
              icon: "brush",
              text: "Carrelage au sol ou mural, peinture, tapisserie, …"
            }
          ],
          [
            {
              name: "outdoors",
              title: "Extérieur",
              icon: "shovel",
              text: "Terrassement, pose de pavés, pose de grillage et de portail, …"
            },
            {
              name: "nettoyage",
              title: "Nettoyage",
              icon: "clean",
              text: "Intervention suite à sinistre, débarrassage d’encombrants, …"
            }
          ]
      ];

    }]).filter('to_trusted', ['$sce', function($sce){
      return function(text) {
        return $sce.trustAsHtml(text);
      };
    }]);

$(function()
{
  $(".modal").on("show.bs.modal", function()  {
    var modal = this;
    window.location.hash = modal.id;
    window.onhashchange = function() {
      if (!location.hash){
        $(modal).modal('hide');
      }
    }
  }).on("hide.bs.modal", function()  {
    history.pushState('', document.title, window.location.pathname);
  });

  if (location.hash) {
    $('.modal' + location.hash).modal('show');
  }
});
